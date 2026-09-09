import SectionTitle from "@/components/shared/SectionTitle/SectionTitle";
import { getCategories } from "@/services/categories.service";
import { CategoriesResponse } from "@/types/response.type";
import Image from "next/image";

export default async function Categories() {
  const categories: CategoriesResponse = await getCategories();
  // console.log(categories.data);

  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle titlep1="Shop By " titlep2="Categories"/>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.data.map((cat) => (
            <div className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition cursor-pointer bg-primary-100 group" key={cat._id}>
              <div className="h-30 w-30 overflow-hidden rounded-full flex justify-center items-center mx-auto group-hover:bg-primary-200 transition mb-3">
                <Image src={cat.image} alt={cat.name} width={80} height={80} className="object-cover w-full h-full" />
              </div>
              <h3 className="font-medium">{cat.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
