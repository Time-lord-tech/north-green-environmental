import { cn } from "../../lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[19rem] grid-cols-1 md:grid-cols-3 gap-5 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
  footer,
  onClick,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
  onClick?: () => void;
}) => {
  const Component = onClick ? "button" : "div";
  return (
    <Component
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "row-span-1 rounded-2xl group/bento hover:shadow-xl transition-[box-shadow,border-color] duration-200 p-5 bg-white border border-slate-200/80 hover:border-emerald-500/50 justify-between flex flex-col space-y-4 text-left w-full",
        onClick && "cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-1 transition-transform duration-200">
        {icon}
        <div className="font-heading font-bold text-slate-900 text-lg mb-1.5 mt-2">
          {title}
        </div>
        <div className="font-body font-normal text-slate-600 text-sm leading-relaxed">
          {description}
        </div>
        {footer}
      </div>
    </Component>
  );
};
