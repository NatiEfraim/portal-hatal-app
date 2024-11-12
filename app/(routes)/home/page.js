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
  async function updateAdmins(changedData) {}
  async function updateWebsites(changedData) {}

  async function getAdmins() {
    try {
      setLoading(true);
      const response = await axios.get("/users/admins");
      setAdmins(response?.data?.data ?? []);
    } catch (error) {
      // TODO: use toastify
      console.error("Error fetching Admins data:", error);
    } finally {
      setLoading(false);
    }
  }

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

  return (
    <>
      {loading && <Loader />}
      <div className="w-full h-full  flex flex-col justify-between overflow-y-scroll ">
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
                admins={admins}
                websites={websites}
                rahtal={rahtal}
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
