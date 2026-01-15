interface UI_SectionProps {
    children: React.ReactNode;
}

export const UI_Section = ({ children }: UI_SectionProps) => {
    return (
        <div className="w-full h-full p-4 rounded-custom bg-white shadow-custom overflow-hidden flex flex-col justify-center items-center">
            {children}
        </div>
    );
};