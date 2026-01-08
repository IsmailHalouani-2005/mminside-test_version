interface UI_SectionProps {
    children: React.ReactNode;
}

export const UI_Section = ({ children }: UI_SectionProps) => {
    return (
        <div className="w-full h-fit rounded-custom bg-white shadow-custom overflow-hidden">
            {children}
        </div>
    );
};