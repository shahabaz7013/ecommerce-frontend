export default function OfferBanners() {
  const banners = [
    { id: 1, src: '/images/banner1.png', alt: 'Smartphone Sale' },
    { id: 2, src: '/images/banner2.png', alt: 'Kitchen Appliances Sale' },
    { id: 3, src: '/images/banner3.png', alt: 'Audio Soundbar Sale' },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      <div className="flex overflow-x-auto space-x-4 snap-x snap-mandatory py-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {banners.map((banner) => (
          <div key={banner.id} className="min-w-[85%] md:min-w-[32%] h-[240px] md:h-[300px] lg:h-[360px] snap-center flex-shrink-0 cursor-pointer rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 bg-white">
            <img src={banner.src} alt={banner.alt} className="w-full h-full object-cover object-center hover:scale-105 transition duration-500" />
          </div>
        ))}
      </div>
    </div>
  );
}
