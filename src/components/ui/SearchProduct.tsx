import Image from "next/image";

export default function SearchProduct() {
	return (
		<div className="inline-flex h-12 w-60 items-center gap-2 rounded-2xl bg-neutral-100 px-4 py-2 max-md:mt-6">
			<Image
				src="/icons/MagnifyingGlass.png"
				className=""
				alt="جستجوی محصول"
				width={24}
				height={24}
				onError={(e) => {
					console.error("Image failed to load");
					e.currentTarget.style.display = "none";
				}}
			/>
			<span className="text-base text-neutral-400">جستجوی محصول</span>
		</div>
	);
}
