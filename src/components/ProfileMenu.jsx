import { useEffect } from "react";

function ProfileMenu({
    user,
    dropdownOpen,
    setDropdownOpen,
    dropdownRef,
    handleLogout,
    theme
}) {
  console.log("dropdownOpen in ProfileMenu:", dropdownOpen);
    useEffect(() => {
        if (!dropdownOpen) return;

        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownOpen]);

    return (
        <div className="relative" ref={dropdownRef}>

            <button
                onClick={() => setDropdownOpen(prev => !prev)}
                className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold"
            >
                {user?.email?.charAt(0).toUpperCase()}
            </button>

            {dropdownOpen && (
                <div className={`absolute right-0 mt-2 w-44 rounded shadow-lg ${theme === "dark"
                        ? "bg-gray-800 text-white"
                        : "bg-white text-black"
                    }`}>

                    <div className="px-4 py-2 border-b">
                        <p className="text-sm">{user?.email}</p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700"
                    >
                        Logout
                    </button>

                </div>
            )}

        </div>
    );
}

export default ProfileMenu;