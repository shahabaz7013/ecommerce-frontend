export default function SaleBanner() {
  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mb-4">
      <div className="w-full relative rounded-md overflow-hidden bg-[#F8E1E8] shadow-sm flex items-center justify-between p-4 md:p-8 min-h-[160px]">
        <div className="text-gray-800 font-medium text-sm flex items-center space-x-2">
          <span>Sale ends in</span>
          <div className="flex items-center space-x-1 font-bold text-white">
            <span className="bg-blue-600 px-2 py-1 rounded text-xs">22 Hrs</span>
            <span className="text-blue-600">:</span>
            <span className="bg-blue-600 px-2 py-1 rounded text-xs">51 Min</span>
            <span className="text-blue-600">:</span>
            <span className="bg-blue-600 px-2 py-1 rounded text-xs">32 Sec</span>
          </div>
        </div>
      </div>
    </div>
  );
}
