"use client";

import { useState, useEffect } from "react";
import { 
  MoreVertical, Settings, House, Users, Calendar, 
  MessageSquare, CreditCard, Menu, X, Moon, Sun 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Overview", icon: House },
  { name: "Patients", icon: Users },
  { name: "Schedule", icon: Calendar },
  { name: "Messages", icon: MessageSquare },
  { name: "Transactions", icon: CreditCard },
];

export default function Navbar() {
  const [activeNav, setActiveNav] = useState("Patients");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle function for the cute dark mode switch
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className="grid grid-cols-[auto_1fr_auto] items-center px-4 py-3
       bg-white dark:bg-gray-900 border-b dark:border-gray-800 shadow-sm rounded-4xl mx-6 mt-4 transition-colors duration-300">
        
        {/* Left Section: Logo & Theme Toggle */}
        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">H</span>
            </div>
            <span className="text-xl font-bold text-blue-600">MediDash</span>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
            title="Toggle Theme"
          >
            {isDarkMode ? (
              <Sun className="h-4 w-4 text-yellow-500" />
            ) : (
              <Moon className="h-4 w-4 text-gray-600" />
            )}
          </button>
        </div>

        {/* Center Navigation - Desktop Only */}
        <div className="hidden md:flex justify-center gap-6 ml-6">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeNav === link.name;
            return (
              <button
                key={link.name}
                onClick={() => setActiveNav(link.name)}
                className={`flex items-center gap-2 font-medium transition-colors ${
                  isActive
                    ? "text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-2xl"
                    : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{link.name}</span>
              </button>
            );
          })}
        </div>

       {/* Right Section - Desktop Only */}
        <div className="hidden md:flex items-center justify-self-end">
          {/* Profile Indicator */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-full p-1 pr-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/doctor-avatar.svg" alt="Dr. Smith" />
                  <AvatarFallback>DS</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden lg:inline dark:text-gray-200">Dr. Smith</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View Profile</DropdownMenuItem>
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Vertical Divider */}
          <div className="h-6 w-px bg-gray-300 dark:bg-gray-700 mx-2" />

          {/* Settings */}
          <Button variant="ghost" size="icon" className="dark:text-gray-300 dark:hover:bg-gray-800">
            <Settings className="h-5 w-5" />
          </Button>

          {/* 3 Dots (More Options) */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="dark:text-gray-300 dark:hover:bg-gray-800">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit Dashboard</DropdownMenuItem>
              <DropdownMenuItem>Help</DropdownMenuItem>
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center justify-end dark:text-gray-300"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mx-6 mt-1 bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl shadow-lg overflow-hidden transition-colors duration-300">
          {/* Mobile Nav Links */}
          <div className="p-4 border-b dark:border-gray-800">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeNav === link.name;
              return (
                <button
                  key={link.name}
                  onClick={() => {
                    setActiveNav(link.name);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full p-3 rounded-xl font-medium transition-colors ${
                    isActive
                      ? "text-blue-600 bg-blue-50 dark:bg-blue-900/30"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{link.name}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Profile & Actions */}
          <div className="p-4">
            {/* Profile */}
            <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 mb-2 transition-colors">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/doctor-avatar.svg" alt="Dr. Smith" />
                <AvatarFallback>DS</AvatarFallback>
              </Avatar>
              <div className="text-left">
                <p className="text-sm font-medium dark:text-gray-200">Dr. Smith</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Administrator</p>
              </div>
            </button>

            {/* Settings */}
            <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors">
              <Settings className="h-5 w-5" />
              <span className="text-sm font-medium">Settings</span>
            </button>

            {/* Edit Dashboard */}
            <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors">
              <MoreVertical className="h-5 w-5" />
              <span className="text-sm font-medium">More Options</span>
            </button>

            {/* Logout */}
            <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 mt-2 transition-colors">
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}