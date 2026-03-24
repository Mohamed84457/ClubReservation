// icons mui
import CircleTwoToneIcon from "@mui/icons-material/CircleTwoTone";
export default function Slotcatalog() {
  return (
    <div className="flex gap-1">
      <div className="flex m-1 ">
        <div className=" h-4 w-4 bg-white rounded-full border-2 border-black  flex   " />
        <span className="ml-2 text-sm text-gray-700 ">Available</span>
      </div>
      {/* available */}
      <div className="flex m-1">
        <div className=" h-4 w-4 bg-gray-200 rounded-full border-2 border-gray-500  " />{" "}
        <span className="ml-2 text-sm text-gray-700 ">Booked</span>
      </div>
      {/* booked */}
      <div className="flex m-1">
        <div className=" h-4 w-4 bg-green-500 rounded-full border-2 border-green-500  " />{" "}
        <span className="ml-2 text-sm text-gray-700 ">selected</span>
      </div>
      {/* selected  */}
      <div className="flex m-1">
        <div className=" h-4 w-4 bg-red-200 rounded-full border-2 border-red-500  " />{" "}
        <span className="ml-2 text-sm text-gray-700 ">Maintenance</span>
      </div>
      {/* maintenance  */}
    </div>
  );
}
