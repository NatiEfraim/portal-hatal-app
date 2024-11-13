"use client";
import useAuth from "@app/hooks/useAuth";
import axios from "@app/lib/axios";
import Header from "@components/Header";
import Hero from "@components/Hero/Hero";
import Navigation from "@components/Navigation/Navigation";
import Loader from "@components/ui/Loader";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function HomePage() {
  const { user } = useAuth({ middleware: "auth" });

  const [loading, setLoading] = useState(true);
  const [rahtal, setRahtal] = useState({});
  const [admins, setAdmins] = useState([]);
  const [websites, setWebsites] = useState([]);
  console.log("loading", loading);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rahtalRes, adminsRes, websitesRes] = await Promise.all([
          axios.get("/rahtal"),
          axios.get("/users/admins"),
          axios.get("/websites"),
        ]);

        setRahtal(rahtalRes?.data?.data ?? {});
        setAdmins(adminsRes?.data?.data ?? []);
        setWebsites(websitesRes?.data?.data ?? []);
      } catch (error) {
        // TODO: use toastify
        toast.error(error?.message ?? "אירעה שגיאה. פנה למנהל המערכת");
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);
  // RAHTAL
  async function getRahtal() {
    try {
      setLoading(true);
      const response = await axios.get("/rahtal");
      setRahtal(response?.data?.data ?? {});
    } catch (error) {
      // TODO: use toastify
      console.error("Error fetching Rahtal data:", error);
    } finally {
      setLoading(false);
    }
  }
  async function updateRahtal(changedData, uuid) {
    const formData = new FormData();
    for (const key in changedData) {
      formData.append(key, changedData[key]);
    }

    try {
      setLoading(true);
      const response = await axios.post(`/rahtal/${uuid}`, formData);
      await getRahtal();
      return response;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }

  // ADMINS
  async function getAdmins() {
    try {
      const response = await axios.get("/users/admins");
      setAdmins(response?.data?.data ?? []);
    } catch (error) {
      // TODO: use toastify
      console.error("Error fetching Admins data:", error);
    }
  }
  // TODO: refactor this function
  async function updateAdmins(deletedAdmins, addedAdmins) {
    console.log("deleteAdmins: ", deletedAdmins);
    console.log("addedAdmins: ", addedAdmins);
    try {
      setLoading(true);
      if (deletedAdmins?.length !== 0 && addedAdmins?.length !== 0) {
        const [deletedRes, addedRes] = await Promise.all([
          axios.delete("/users/admins", { data: deletedAdmins }),
          axios.post("/users/admins", addedAdmins),
        ]);
        console.log("Delete response:", deletedRes);
        console.log("Add response:", addedRes);
      } else if (deletedAdmins?.length !== 0) {
        const deletedRes = await axios.delete("/users/admins", {
          data: deletedAdmins,
        });
        console.log("Delete response:", deletedRes);
      } else if (addedAdmins?.length !== 0) {
        const addedRes = await axios.post("/users/admins", addedAdmins);
        console.log("Add response:", addedRes);
      }
      await getAdmins();
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  }

  // WEBSITES
  async function getWebsites() {
    try {
      setLoading(true);
      const response = await axios.get("/websites");
      setWebsites(response?.data?.data ?? []);
    } catch (error) {
      // TODO: use toastify
      console.error("Error fetching Websites data:", error);
    } finally {
      setLoading(false);
    }
  }
  async function updateWebsites(changedData) {}

  return (
    <>
      {loading && <Loader />}
      <div className="w-full h-full  flex flex-col justify-between overflow-y-scroll outline">
        <div className="w-full flex-auto">
          <div className="flex flex-col w-full h-[1035px] background  z-0 ">
            <header className="">
              <Header
                title="/assets/images/header-title-white.svg"
                icons="/assets/icons/header-icons-transparent.svg"
                color="text-white border-white"
              />
            </header>

            <section className="w-full flex-1">
              <Hero
                user={user?.data}
                rahtal={rahtal}
                admins={admins}
                websites={websites}
                updateRahtal={updateRahtal}
                updateAdmins={updateAdmins}
                updateWebsites={updateWebsites}
              />
            </section>
          </div>

          <section className="w-full h-fit" id="navigation">
            <Navigation websites={websites} />
          </section>
        </div>
        <footer
          id="footer"
          className="w-full py-7  bg-dark text-white text-base flex justify-center items-center  z-10"
        >
          פותח ע״י מסגרת אמ״ת
        </footer>
      </div>
    </>
  );
}
