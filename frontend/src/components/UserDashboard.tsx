import dayjs from "dayjs";

export const UserDashboard = ({ data, isLoading }) => {
  // =============================
  //  Data Mapping
  // =============================
  const me = data;

  return (
    <div className="min-h-screen bg-white px-6 py-6 text-gray-900">
      
      {/* =============================
          Header
      ============================= */}
      <h2 className="text-lg font-semibold mb-6">My Dashboard</h2>

      {/* =============================
          Grid Layout
      ============================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* =============================
            Card - My Info
        ============================= */}
        <div className="border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            My Info
          </h3>

          {/* Loading State */}
          {isLoading ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ) : (
            /* Content */
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-gray-500">Name:</span>{" "}
                <span className="font-medium">
                  {me?.firstName} {me?.lastName}
                </span>
              </p>

              <p>
                <span className="text-gray-500">Email:</span>{" "}
                <span>{me?.email || "-"}</span>
              </p>

              <p>
                <span className="text-gray-500">Role:</span>{" "}
                <span className="capitalize">{me?.role || "-"}</span>
              </p>
            </div>
          )}
        </div>

        {/* =============================
            Card - Department
        ============================= */}
        <div className="border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            Department
          </h3>

          {/* Loading State */}
          {isLoading ? (
            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          ) : (
            /* Content */
            <p className="text-sm font-medium">
              {me?.department?.name || "Not assigned"}
            </p>
          )}
        </div>

        {/* =============================
            Card - Joined Date
        ============================= */}
        <div className="border border-gray-200 rounded-xl p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            Joined
          </h3>

          {/* Loading State */}
          {isLoading ? (
            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          ) : (
            /* Content */
            <p className="text-sm font-medium">
              {me?.createdAt
                ? dayjs(me.createdAt).format("YYYY-MM-DD")
                : "-"}
            </p>
          )}
        </div>

      </div>
    </div>
  );
};