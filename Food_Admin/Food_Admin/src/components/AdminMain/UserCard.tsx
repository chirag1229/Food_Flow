import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { FetchAllUserByAdmin } from "../Api/FetchAllUser";
import PageBreadcrumb from "../common/PageBreadCrumb";
import { RadialSpinner } from "../common/Loading";

interface userdata {
  _id: string;
  Email: string;
  MobileNo: string;
  gender: string;
  userName: string;
  DietaryPreferences: string;
}

// get All user
const UserCard = () => {
  const [user, setUser] = useState<userdata[]>([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [search, setSearch] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch All User
  const fetchUser = async () => {
    try {
      const data = await FetchAllUserByAdmin({ page, limit, search });
      setUser(data);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  // Searching api fetch
  useEffect(() => {
    setLoading(true);
    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      fetchUser();
    }, 1000);

    setDebounceTimer(timer);

    return () => clearTimeout(timer);
  }, [page, search]);

  // Pagination Controls
  const handlePrevPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNextPage = () =>
    setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <PageBreadcrumb pageTitle="All User" />
      <div className="">
        <div className="w-full bg-white/[0.02] py-3  rounded-t-lg shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white px-3">
              Total {user.length} Users
            </h3>

            <div className="flex items-center justify-end w-full max-w-4xl mb-4">
              <div className="mr-3 relative w-full max-w-sm">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search User..."
                  className="pl-10 pr-4 py-2 border mt-1 border-gray-300 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-700 w-full"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="min-w-full table-auto border-collapse dark:border-gray-700 rounded-b-lg shadow-md ">
              <thead className="bg-gray-100 dark:bg-gray-800">
                <tr>
                  <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                    No
                  </th>
                  <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                    Name
                  </th>
                  <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                    Email
                  </th>
                  <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                    Mobile
                  </th>
                  <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                    Gender
                  </th>
                  <th className="px-5 py-4 text-md text-gray-500 dark:text-gray-500">
                    Diet
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/[0.05] text-center">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-6 text-gray-500 dark:text-gray-400 animate-pulse"
                    >
                      <span className="animate-pulse">
                        <RadialSpinner
                          size="lg"
                          color="white"
                          text="Loading User..."
                        />
                      </span>
                    </td>
                  </tr>
                ) : user.length > 0 ? (
                  user.map((u, index) => (
                    <tr
                      key={index}
                      className="hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                        {(page - 1) * limit + index + 1}
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                        {u.userName}
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                        {u.Email}
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                        {u.MobileNo}
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                        {u.gender}
                      </td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                        {u.DietaryPreferences}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-6 text-gray-500 dark:text-gray-400"
                    >
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* pagination */}
        {(totalPages > 1 || user.length >= limit) && (
          <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 px-4 py-4 border-t border-gray-200 dark:border-white/[0.1] text-sm text-gray-700 dark:text-gray-300">
            <div>
              Page {page} of {totalPages} • Showing {(page - 1) * limit + 1}–
              {Math.min(page * limit, user.length + (page - 1) * limit)} Items
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={handlePrevPage}
                disabled={page === 1}
                className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors${
                  page === 1
                    ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700 dark:text-gray-600"
                    : "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              {[...Array(totalPages)].map((_, idx) => (
                <button
                  key={idx + 1}
                  onClick={() => setPage(idx + 1)}
                  className={`px-3 py-1.5 rounded-md border ${
                    page === idx + 1
                      ? "bg-blue-600 text-white border-blue-600"
                      : "text-gray-700 dark:text-gray-200 border-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                onClick={handleNextPage}
                disabled={page === totalPages}
                className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                  page === totalPages
                    ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700 dark:text-gray-600"
                    : "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default UserCard;
