import React from 'react';
import { PHONE_NUMBERS } from "../constants";
import { formatPhoneNumber } from "../utils/formatPhoneNumber";
import logos from "../assets/logos.jpg";
import callIcon from "../assets/icon/call.gif";
import ThemeToggle from "./ThemeToggle";

const Header: React.FC = () => {
    return (
        <div>
            {/* Phone Section - Mobile (Top) */}
            <div className="flex md:hidden w-full h-10 bg-primary items-center font-semibold text-sm gap-3 justify-center text-primary-foreground px-1" data-aos="flip-up"
                data-aos-offset="300"
                data-aos-easing="ease-in-sine">
                <div className="flex flex-col items-center space-y-1 w-[9%]">
                    <img src={callIcon} alt="Call" />
                </div>
                {PHONE_NUMBERS.map((num, index) => (
                    <p key={index} className="text-white text-[16px]">
                        <a href={`tel:${num}`} className="text-inherit hover:underline">
                            {formatPhoneNumber(num)}
                        </a>
                        {index < PHONE_NUMBERS.length - 1 ? "/" : ""} {" "}
                    </p>
                ))}
            </div>

            {/* Header Section */}
            <header className="flex w-full justify-between items-center mb-3 px-3 pt-2">
                {/* Logo Section */}
                <div className="flex items-center">
                    <div className="flex gap-2 items-center">
                        <div className="w-16 h-16 md:w-24 md:h-24">
                            <img
                                src={logos}
                                alt="Logo"
                                className="rounded-full w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="text-2xl font-semibold text-foreground whitespace-nowrap">SAN SAN</h3>
                            <p className="text-xs text-muted-foreground whitespace-nowrap">@Electronic-store</p>
                        </div>
                    </div>
                </div>

                {/* Theme Toggle - Mobile */}
                <div className="md:hidden">
                    <ThemeToggle />
                </div>

                <div className="hidden md:flex items-center justify-end gap-4">
                    <ThemeToggle />

                    <div className="flex flex-col items-center space-y-1 w-[8%]">
                        <img src={callIcon} alt="Call" className='rounded-full' />
                    </div>

                    <div className="text-start text-[18px] leading-snug font-medium text-foreground">
                        {PHONE_NUMBERS.map((num, index) => (
                            <p key={index}>
                                <a href={`tel:${num}`} className="text-inherit hover:underline">
                                    {formatPhoneNumber(num)}
                                </a>
                            </p>
                        ))}
                    </div>
                </div>
            </header>
        </div>
    );
};

export default Header;
