import { useUsers } from "../../hooks/useUsers";
import { Users } from "lucide-react";

export default function Team() {
  const { data: users, isLoading } = useUsers();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Team</h1>
        <p className="text-slate-500 mt-1">{users?.length ?? 0} members</p>
      </div>

      {users && users.length === 0 ? (
        <div className="text-center py-20">
          <Users size={48} className="text-slate-200 mx-auto mb-4" />
          <p className="text-slate-500">No team members yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {users?.map((member) => (
            <div key={member.id} className="bg-white rounded-xl border border-slate-100 p-5 flex items-center gap-4">
              <div className="w-11 h-11 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-indigo-700 font-semibold text-lg">
                  {member.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{member.name}</p>
                <p className="text-xs text-slate-500 truncate">{member.email}</p>
                <span
                  className={`inline-flex mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                    member.role === "admin"
                      ? "bg-indigo-100 text-indigo-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
