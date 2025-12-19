import Header from "@/components/Header";
import PieChart from "@/components/PieCart";
import type { Drink } from "@/types/Drink";

export default async function drinkPage({ params }: { params: { drinkSlug: string } }) {
    const { drinkSlug } = await params; 

    const response: Response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${drinkSlug}`);
    const { drinks } = await response.json();
    const drink: Drink | null = drinks ? drinks[0] : null;

    return (
        <div className="w-full">
            <Header homeButton={true}>{drink?.strDrink}</Header>
            {drink && (
                <div className="flex flex-col items-center px-[20px]">
                    <img src={drink.strDrinkThumb} alt={drink.strDrink} className="rounded-full w-[40%] mt-[30px]" />
                    <h2 className="text-[20px] font-bold mt-[20px]">{drink.strDrink}</h2>
                    <PieChart drink={drink} />
                    <p className="text-[17px] mt-[10px] mb-[20px]">{drink.strInstructions}</p>
                </div>
            )}
            {!drink && <p>Drink not found.</p>}
        </div>
    );
}