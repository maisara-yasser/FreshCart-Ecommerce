import { getAllCategories } from "./Apis/categories.api";
import CategoriesItem from "./components/CategoriesItem";
import EmptyCategories from "./components/EmptyCategories";
import CategoriesHeading from "./components/CategoriesHeading";

export default async function Categories() {
    const response = await getAllCategories();
    return (
        <>
            <section id="categories" className="py-10">
                <div className="container mx-auto px-4">
                    <CategoriesHeading />
                    {response.data.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {response.data.map((category) => (
                                <CategoriesItem key={category._id} category={category} />
                            ))}
                        </div>
                    ) : <EmptyCategories />}
                </div>
            </section>
        </>
    )
}
