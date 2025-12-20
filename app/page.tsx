'use client';
import { useEffect, useState, useRef, ChangeEvent } from "react";
import Link from "next/link";
import Image from 'next/image';
import Header from "../components/Header";
import type { Drink } from "../types/Drink";

export default function Home() {
  const [inputText, setInputText] = useState<string>("");
  const [searchResults, setSearchResults] = useState<{ drinks: Drink[] } | string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inputText}`)
      .then((response) => response.json())
      .then((searchResults) => setSearchResults(searchResults))
      .catch((error) => console.error("Error fetching search results:", error));
  }, [inputText]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setInputText(query);
  }

  const slugName = (name: string) => {
    return name.toLowerCase().replace(/\s+/g, '-');
  }

  return (
    <div className="relative w-full">
      <Header>Thirsty</Header>
      <main className="flex w-full flex-1 flex-col text-center">
        <div className="w-full p-2 text-lg font-medium border-b-2 border-neutral-200">
          <div className="flex flex-row align-center rounded-md w-full bg-neutral-200 p-2">
            <Image src="images/search.svg" alt="Search" width={24} height={24} className="mr-1" />
            <input type="text" ref={inputRef} onChange={(e) => handleInputChange(e)} placeholder="Find a Drink" className="text-[17px] w-full focus:outline-none" />
            <button onClick={() => { if (inputRef.current) inputRef.current.value = ""; setInputText(""); }} className="cursor-pointer">
              <Image src="images/close.svg" alt="Clear" width={24} height={24} />
            </button>
          </div>
        </div>
        <div className="results-wrapper w-full overflow-y-auto">
          {searchResults && typeof searchResults !== 'string' && Array.isArray(searchResults.drinks) ? (
            searchResults.drinks.map((drink: Drink) => (
              <Link href={`/${slugName(drink.strDrink)}`} className="ml-auto">
                <div key={drink.idDrink} className="flex flex-row align-center border-b-1 border-gray-200 items-center justify-between hover:bg-gray-100">
                  <div className="flex flex-row align-center items-center">
                    <img src={drink.strDrinkThumb} alt={drink.strDrink} className="w-[40px] m-[10px] mr-[15px] object-cover rounded-full" />
                    <span className="text-[17px]">{drink.strDrink}</span>
                  </div>
                  <Image src="images/right-arrow.svg" alt="View Drink" width={12} height={12} className="mr-2"/>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-gray-500 my-4">
              {inputText === "" ? "Start typing to find a drink." : "No results found."}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
