type SectionHeaderProps = {
  title: string;
};

function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="w-full flex items-center  gap-4 my-14">
      <div className="flex-1 h-px bg-gray-300" />
      <h2 className="text-lg sm:text-xl font-semibold text-gray-700 whitespace-nowrap text-wrap">
        {title}
      </h2>
      <div className="flex-1 h-px bg-gray-300" />
    </div>
  );
}

export default SectionHeader;
