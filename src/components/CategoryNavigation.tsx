import { PiFlashlightLight, PiFlashlightFill } from "react-icons/pi";
import { MdOutlineWindow, MdWindow } from "react-icons/md";
import { RiFlashlightLine, RiFlashlightFill } from "react-icons/ri";
import { GiChisel } from "react-icons/gi";
import { useSearchParams } from "react-router-dom";
import { cn } from "../lib/utils";
import { useRef, type KeyboardEvent, type ReactNode } from "react";

interface MenuItem {
  label: string;
  icon: ReactNode;
  activeIcon: ReactNode;
}

const DEFAULT_CATEGORY = "ទាំងអស់";

const menuItems: MenuItem[] = [
  {
    label: DEFAULT_CATEGORY,
    icon: <MdOutlineWindow size={18} />,
    activeIcon: <MdWindow size={18} />,
  },
  {
    label: "ពិលឆក់",
    icon: <RiFlashlightLine size={18} />,
    activeIcon: <RiFlashlightFill size={18} />,
  },
  {
    label: "ពិលភ្លឺខ្លាំង",
    icon: <PiFlashlightLight size={18} />,
    activeIcon: <PiFlashlightFill size={18} />,
  },
  {
    label: "ដំបងរលាស់",
    icon: <GiChisel size={18} />,
    activeIcon: <GiChisel size={18} />,
  },
];

const CategoryNavigation = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || DEFAULT_CATEGORY;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleCategoryChange = (label: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("category", label);
      return next;
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % menuItems.length
        : (index - 1 + menuItems.length) % menuItems.length;
    const nextTab = tabRefs.current[nextIndex];
    nextTab?.focus();
    handleCategoryChange(menuItems[nextIndex].label);
  };

  return (
    <div
      role="tablist"
      aria-label="Product categories"
      className="flex overflow-x-auto snap-x snap-mandatory space-x-6 px-3 py-3 scrollbar-hide bg-card/50 backdrop-blur-sm [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]"
      data-aos="flip-up"
    >
      {menuItems.map((item, index) => {
        const isActive = activeCategory === item.label;

        return (
          <button
            key={item.label}
            ref={(el) => (tabRefs.current[index] = el)}
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => handleCategoryChange(item.label)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className="flex flex-col items-center gap-1.5 flex-shrink-0 snap-center focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-xl"
          >
            <div
              className={cn(
                "w-16 h-16 flex items-center justify-center rounded-full border border-border transition-all duration-300 ease-out",
                isActive
                  ? "bg-primary text-primary-foreground scale-105 text-white shadow-md shadow-primary/30"
                  : "bg-card backdrop-blur-sm text-foreground shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] hover:scale-105 active:scale-95"
              )}
            >
              {isActive ? item.activeIcon : item.icon}
            </div>

            <span
              className={cn(
                "text-sm font-medium transition-colors duration-200",
                isActive ? "text-primary" : "text-foreground"
              )}
            >
              {item.label}
            </span>

            <span
              className={cn(
                "h-1 rounded-full bg-primary transition-all duration-300 ease-out",
                isActive ? "w-4 opacity-100" : "w-0 opacity-0"
              )}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
};

export default CategoryNavigation;
