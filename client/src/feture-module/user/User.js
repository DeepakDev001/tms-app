import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUserList } from "../../core/data/redux/action/user/userActions";

const User = () => {
  const dispatch = useDispatch();
  const { userList, loading, error } = useSelector(
    ( state ) => state.userModule.user
  );

  useEffect( () => {
    //Fetch only if userList is empty
    if ( !userList || userList.length === 0 ) {
      dispatch( fetchUserList() );
    }
  }, [ dispatch, userList ] );

  //======= JSX Return 
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">User List</h2>

      {/* Loading State */ }
      { loading && <p className="text-blue-600">Loading users...</p> }

      {/* Error State */ }
      { error && <p className="text-red-600">{ error }</p> }

      {/* Table */ }
      { !loading && !error && userList.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 shadow-md rounded-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 border">#</th>
                <th className="px-4 py-2 border">User ID</th>
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">Email</th>
                <th className="px-4 py-2 border">Role</th>
                <th className="px-4 py-2 border">Created At</th>
              </tr>
            </thead>
            <tbody>
              { userList.map( ( user, index ) => (
                <tr key={ user._id } className="hover:bg-gray-50">
                  <td className="px-4 py-2 border">{ index + 1 }</td>
                  <td className="px-4 py-2 border">{ user.userId }</td>
                  <td className="px-4 py-2 border">{ user.name }</td>
                  <td className="px-4 py-2 border">{ user.email }</td>
                  <td className="px-4 py-2 border">{ user.role }</td>
                  <td className="px-4 py-2 border">
                    { new Date( user.createdAt ).toLocaleString() }
                  </td>
                </tr>
              ) ) }
            </tbody>
          </table>
        </div>
      ) }

      {/* No Users Found */ }
      { !loading && !error && userList.length === 0 && (
        <p className="text-gray-600">No users found.</p>
      ) }
    </div>
  );
};

export default User;
