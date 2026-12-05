export default function SidebarItem({ 
  icon, 
  label, 
  isActive, 
  onClick, 
  isCollapsed, 
  hasDropdown, 
  isDropdownOpen 
}) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div className="sidebar-item-wrapper">
      <button
        className={`sidebar-nav-item ${isActive ? "active" : ""} ${hasDropdown ? "has-dropdown" : ""}`}
        onClick={onClick}
        onKeyDown={handleKeyPress}
        title={label}
      >
        <span className="nav-icon">{icon}</span>
        {!isCollapsed && (
          <>
            <span className="nav-text">{label}</span>
            {hasDropdown && (
              <span className={`dropdown-chevron ${isDropdownOpen ? "open" : ""}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
            )}
          </>
        )}
      </button>
    </div>
  );
}