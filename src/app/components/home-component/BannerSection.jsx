"use client"
import React from 'react';
import { IoMdClose } from "react-icons/io";

export default function BannerSection() {
    let openEnquiryModel = () => {
        console.log("Enquiry Button is Clicked");
    }
    return (
        <>
            <div className="w-[350px] fixed top-[-1000px] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
               
                <form className="bg-white p-6 rounded shadow-md">
                     <h2 className="text-2xl font-bold relative mb-4">Enuiry Now
                    <button type="button" className="absolute top-0 right-0 text-gray-500 hover:text-gray-700
                    cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"><IoMdClose /></button>
                </h2>
                    {/* Name */}
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                        <input type="text" id="name"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500" />
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="email"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500" />
                    </div>

                    {/* Message */}
                    <div className="mb-4">
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700" >Message</label>
                        <textarea
                            id="message"
                            rows="4"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Submit
                    </button>
                </form>
            </div>

            <section
                className="h-screen w-full bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        'url("https://pinnacle-khaki.vercel.app/mediaFiles/Home%20page/Counter%20number/slider%2001145/slider-6/img/1.webp")',
                }}
            >
                <div className="max-w-[1280px] mx-auto h-full flex flex-col items-center justify-center px-4">

                    <h1 className="text-3xl md:text-5xl font-bold text-white text-center">
                        Where Hospitality Meets Home in Mohali Tallest Icon
                    </h1>

                    <p className="mt-5 max-w-[800px] text-white text-center text-base md:text-lg">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                        Sit assumenda, atque eveniet quisquam, repellendus unde
                        adipisci sequi eum repudiandae iusto numquam nihil,
                        blanditiis culpa minus excepturi provident alias dignissimos.
                    </p>
                    <button onClick={openEnquiryModel} className="bg-white p-3">Enquiry  Now</button>
                </div>
            </section>
        </>
    );
}