const UserCard = ({ user }) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      
      {/* Name */}
      <h2 className="text-lg font-bold text-gray-900">
        {user.name}
      </h2>

      {/* Username */}
      <p className="mt-1 text-sm text-blue-600">
        @{user.username}
      </p>

      <div className="mt-4 space-y-3 text-sm">
        
        {/* Email */}
        <div>
          <p className="font-semibold text-gray-700">
            Email
          </p>

          <p className="text-gray-500">
            {user.email}
          </p>
        </div>

        {/* Phone */}
        <div>
          <p className="font-semibold text-gray-700">
            Phone
          </p>

          <p className="text-gray-500">
            {user.phone}
          </p>
        </div>

        {/* Website */}
        <div>
          <p className="font-semibold text-gray-700">
            Website
          </p>

          <p className="text-gray-500">
            {user.website}
          </p>
        </div>

        {/* Company */}
        <div>
          <p className="font-semibold text-gray-700">
            Company
          </p>

          <p className="text-gray-500">
            {user.company.name}
          </p>
        </div>

      </div>
    </div>
  );
};

export default UserCard;