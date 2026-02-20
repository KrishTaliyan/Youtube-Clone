import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAssets, deleteAsset } from "../features/assets/assetSlice";

export default function MyAssets() {
  const dispatch = useDispatch();
  const { list = [] } = useSelector((state) => state.assets || {});

  useEffect(() => {
    dispatch(fetchAssets());
  }, [dispatch]);

  return (
    <div className="px-10 py-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-8">My Assets</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {list.length === 0 && (
          <p className="text-gray-500">No assets uploaded yet</p>
        )}

        {list.map((asset) => {
          if (!asset) return null;

          return (
            <div
              key={asset._id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              {asset.filetype?.includes("image") ? (
                <img
                  src={asset.url}
                  className="h-52 w-full object-cover"
                  alt="asset"
                />
              ) : (
                <video
                  src={asset.url}
                  controls
                  className="h-52 w-full"
                />
              )}

              <div className="p-4">
                <p className="text-sm font-semibold">
                  {asset.originalname}
                </p>

                <button
                  onClick={() => dispatch(deleteAsset(asset._id))}
                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}