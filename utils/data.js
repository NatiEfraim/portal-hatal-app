import axios from "@app/lib/axios";
import { toast } from "react-toastify";

export const admins = [
	{
		uuid: "f932c1a1-1ea5-4102-9838-b45802db9de0",
		personal_id: "123456789",
		personal_number: "1234567",
		full_name: "מנהל מערכת 1",
	},
	{
		uuid: "729057e4-76e8-476d-ac10-a905540941ac",
		personal_id: "123456788",
		personal_number: "1234568",
		full_name: "מנהל מערכת 2",
	},
	{
		uuid: "fbfc8402-12f5-4356-8e28-b664a478a6df",
		personal_id: "123456787",
		personal_number: "1234569",
		full_name: "מנהל מערכת 3",
	},
	{
		uuid: "fbfc8402-12f5-4356-8e28-b664a478a655",
		personal_id: "123456755",
		personal_number: "1234555",
		full_name: "מנהל מערכת 4",
	},
	{
		uuid: "fbfc8402-12f5-4356-8e28-b664a478a644",
		personal_id: "123456744",
		personal_number: "1234544",
		full_name: "מנהל מערכת 5",
	},
	{
		uuid: "fbfc8402-12f5-4356-8e28-b664a478a633",
		personal_id: "123456733",
		personal_number: "1234533",
		full_name: "מנהל מערכת 6",
	},
	{
		uuid: "fbfc8402-12f5-4356-8e28-b664a478a622",
		personal_id: "123456722",
		personal_number: "1234522",
		full_name: "מנהל מערכת 7",
	},
	{
		uuid: "fbfc8402-12f5-4356-8e28-b664a478a611",
		personal_id: "123456711",
		personal_number: "1234511",
		full_name: "מנהל מערכת 8",
	},
	{
		uuid: "fbfc8402-12f5-4356-8e28-b664a478a600",
		personal_id: "123456700",
		personal_number: "1234500",
		full_name: "מנהל מערכת 9",
	},
	{
		uuid: "fbfc8402-12f5-4356-8e28-b664a478a699",
		personal_id: "123456799",
		personal_number: "1234599",
		full_name: "מנהל מערכת 10",
	},
];

export const websites = [
	{
		uuid: "6795d234-9fb7-484e-ad7f-aac52eaff7de",
		name: "Class",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.Class.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "68a545a6-ced3-46ed-a8fd-5916fb96511f",
		name: "Ibiza",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.Ibiza.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "b4e6350f-863f-4b89-a399-23b2df28a035",
		name: "Inzim",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.Inzim.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "7ca61fca-7afa-4cca-9ec0-61be3b29d159",
		name: "Lo yodea",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.Loyodea.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "fcedb9ca-506f-4efa-b581-681a0dbfb44b",
		name: "Ronaldinio",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.Ronaldinio.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "6f448ff4-7939-43fc-89f5-f2e41daa0fd0",
		name: "Raccoon",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.Raccoon.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "986d739a-aeeb-45b2-bf1f-78e985aadd39",
		name: "Mathematics",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.Mathematics.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "7fdb7b94-8f68-4f12-b9b5-a4d06dcd5f70",
		name: "ScienceLab",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.ScienceLab.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "d5d673f9-0d41-4375-8b82-9d7bfc6d730f",
		name: "TechWorld",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.TechWorld.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "aabc5e71-423d-4d8b-8b35-8cb0b6d6e38f",
		name: "EcoGreen",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.EcoGreen.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "b56fbb4f-3389-48f4-a3d8-3de4fb2bc7e1",
		name: "ArtHub",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.ArtHub.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "f3cb5d43-fc7d-4b54-a8c7-4f4d2b4d451c",
		name: "BookNest",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.BookNest.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "e41fb67e-cddb-4ff3-9625-16e6ad8f1d25",
		name: "Healthify",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.Healthify.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "4f6bdf99-1bc5-4c93-a5ea-b2b364c8eabc",
		name: "EduLearn",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.EduLearn.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "2a467b29-8f53-4f1a-8cb8-cd4a46b30b57",
		name: "FitLife",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.FitLife.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "9a6dbf45-93e9-4bcb-a7c4-54673b2d3ab7",
		name: "MusicMania",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.MusicMania.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "eb7bc63c-fb77-4b69-902b-ff3e7d8d6431",
		name: "TravelGo",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.TravelGo.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "da5b4dbf-68e3-4fd8-a749-54a9b6f8e2ad",
		name: "FoodieFiesta",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.FoodieFiesta.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "2fbbf925-5a94-4375-8d4e-3a6fdcf4fa9f",
		name: "GamerHub",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.GamerHub.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
	{
		uuid: "d6cbec91-cbd6-4f44-874d-6b68f4c3eaeb",
		name: "ShopSmart",
		description: "מערכת לניהול אתרים פוריל",
		link: "https://www.ShopSmart.com/",
		image_url: "/assets/images/placeholders/websites-placeholder.png",
	},
];

export const rahtal = {
	uuid: "6dd82965-32b4-4fdf-8c3b-f4b8bc22adff",
	full_name: 'סא"ל ניצנית נדב',
	image_url: "/assets/images/rahtal.png",
};

export async function getADFSUser(personalNumber) {
	try {
		const response = await axios.get(`/users/${personalNumber}`);
		return response;
	} catch (error) {
		toast.error(error?.response?.data);
	}
}
