import { useState, useEffect } from "react";

function useFetch(apiUrl) {
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((results) => {
        setData(results);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        console.log(error);
      });
  }, [apiUrl]);

  return {
    data,
    isLoading,
  };
}

export default useFetch;
