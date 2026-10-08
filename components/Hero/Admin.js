import React, { useState, useEffect, useCallback } from "react";
import Settings from "@components/Settings/Settings";
import Navbar from "@components/Navbar/Navbar";
import { DEFAULT_ERROR_MESSAGE } from "@utils/data";
import { toast } from "react-toastify";
import axios from "@app/lib/axios";

/* Top bar and the management workspace it opens (admin: all screens, archive_viewer: tasks archive only) */
export default function Admin({
	user,
	header,
	general,
	hero,
	websites,
	updateHeader,
	updateGeneral,
	updateHero,
	updateWebsites,
	setLoading,
}) {
	const [admins, setAdmins] = useState([]);
	const [archiveViewers, setArchiveViewers] = useState([]);
	const [adminMenu, setAdminMenu] = useState(false);
	const [request, setRequest] = useState(null);
	const [activeSection, setActiveSection] = useState(null);
	const [pageElement, setPageElement] = useState(null);

	const role = user?.role?.[0] ?? null;
	const isAdmin = role === "admin";
	const canManage = isAdmin || role === "archive_viewer";

	async function getAdmins() {
		try {
			const response = await axios.get("/users/admins");
			setAdmins(response?.data?.data ?? []);
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		}
	}

	async function getArchiveViewers() {
		try {
			const response = await axios.get("/users/archive-viewers");
			setArchiveViewers(response?.data?.data ?? []);
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		}
	}

	async function updateAdmins(deletedAdmins, addedAdmins) {
		setLoading(true);
		try {
			if (deletedAdmins?.length) {
				const deleteRes = await axios.delete("/users/admins", {
					data: deletedAdmins,
				});
				toast.success(deleteRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedAdmins",
				});
			}

			if (addedAdmins?.length) {
				const addRes = await axios.post("/users/admins", addedAdmins);
				toast.success(addRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedAdmins",
				});
			}

			await getAdmins();
			await getArchiveViewers();
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} finally {
			setLoading(false);
		}
	}

	async function updateArchiveViewers(deletedViewers, addedViewers) {
		setLoading(true);
		try {
			if (deletedViewers?.length) {
				const deleteRes = await axios.delete("/users/archive-viewers", { data: deletedViewers });
				toast.success(deleteRes?.data?.message || DEFAULT_ERROR_MESSAGE, { toastId: "UpdatedViewers" });
			}
			if (addedViewers?.length) {
				const addRes = await axios.post("/users/archive-viewers", addedViewers);
				toast.success(addRes?.data?.message || DEFAULT_ERROR_MESSAGE, { toastId: "UpdatedViewers" });
			}
			await getArchiveViewers();
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		setPageElement(document.getElementById("page"));
	}, []);

	function scrollPage(target) {
		const page = document.getElementById("page");
		if (target === "links") {
			document.getElementById("navigation")?.scrollIntoView({ behavior: "smooth", block: "start" });
		} else if (target === "home") {
			page?.scrollTo({ top: 0, behavior: "smooth" });
		}
	}

	const closePopup = (then) => {
		pageElement?.classList?.remove("!overflow-hidden");
		setAdminMenu(false);
		setRequest(null);
		setActiveSection(null);
		if (typeof then === "string") setTimeout(() => scrollPage(then), 50);
	};

	const openPopup = (id) => {
		// the management screens open right under the top bar
		pageElement?.scrollTo({ top: 0 });
		pageElement?.classList?.add("!overflow-hidden");
		if (isAdmin) {
			getAdmins();
			getArchiveViewers();
		}
		setRequest({ id, n: Date.now() });
		setAdminMenu(true);
	};

	/* everything in the top bar goes through here */
	function navigate(target) {
		if (target === "home" || target === "links") {
			if (adminMenu) {
				// leaving the management screens keeps the unsaved-changes confirmation
				setRequest({ id: "close", then: target, n: Date.now() });
			} else {
				scrollPage(target);
			}
			return;
		}
		if (!canManage) return;
		if (adminMenu) {
			setRequest({ id: target, n: Date.now() });
		} else {
			openPopup(target);
		}
	}

	const onSelectedChange = useCallback((id) => setActiveSection(id), []);

	return (
		<>
			<Navbar
				description={header?.description}
				icons={header?.icons}
				user={user}
				role={role}
				activeSection={adminMenu ? activeSection : null}
				onNavigate={navigate}
			/>
			{adminMenu && canManage && (
				<Settings
					user={user}
					role={role}
					header={header}
					general={general}
					hero={hero}
					admins={admins}
					archiveViewers={archiveViewers}
					websites={websites}
					updateHeader={updateHeader}
					updateGeneral={updateGeneral}
					updateHero={updateHero}
					updateAdmins={updateAdmins}
					updateArchiveViewers={updateArchiveViewers}
					updateWebsites={updateWebsites}
					adminMenu={adminMenu}
					requested={request}
					onSelectedChange={onSelectedChange}
					closePopup={closePopup}
				/>
			)}
		</>
	);
}
