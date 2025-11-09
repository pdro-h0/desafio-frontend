import Link from "next/link";

interface AdminHeader {
  route: string;
  title: string;
  buttonContent: string;
}

const AdminHeader = ({ route, title, buttonContent }: AdminHeader) => {
  return (
    <div className="flex flex-col gap-4 md:flex-row-reverse md:items-center md:justify-between">
      <Link
        className="bg-blue-500 text-white px-4 py-2 rounded ml-auto md:ml-0 cursor-pointer"
        href={route}
      >
        {buttonContent}
      </Link>
      <h1 className="text-3xl font-bold mb-8">{title}</h1>
    </div>
  );
};
export default AdminHeader;
