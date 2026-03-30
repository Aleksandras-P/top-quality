import { useState, useEffect } from "react";

function useSetCategory(categoryFromApi) {
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (categoryFromApi === "men's clothing") {
      setCategory("mensClothing");
    } else if (categoryFromApi === "jewelery") {
      setCategory("jewelery");
    } else if (categoryFromApi === "electronics") {
      setCategory("electronics");
    } else if (categoryFromApi === "women's clothing") {
      setCategory("womensClothing");
    }
  }, [categoryFromApi]);

  return { category };
}

export default useSetCategory;
