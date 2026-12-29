import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { TouristPackage } from "@/types/types";
import { packageServices } from "@/services/packageServices";

export const useViewPackage = () => {
  const { slug } = useParams();
  // The result is kept with the id it was loaded for: this page stays mounted
  // when the menu links to another one, and must never show the old data there
  const [loaded, setLoaded] = useState<{
    id: string | undefined;
    data: TouristPackage | null;
  } | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const id = slug?.split("-").pop();
  const isLoading = loaded === null || loaded.id !== id;
  const packageData = isLoading ? null : loaded.data;

  const images = packageData?.package_images || [];

  const next = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    let isCurrent = true;

    const load = async () => {
      let data: TouristPackage | null = null;
      try {
        const res = await packageServices.getOne(Number(id));
        // Anything without an id (e.g. an HTML error page) is not a result
        data = res.data?.id ? res.data : null;
      } catch (err) {
        console.error(err);
      }
      // Ignore a slow answer for a page the visitor already left
      if (!isCurrent) return;
      setCurrentImageIndex(0);
      setLoaded({ id, data });
    };
    load();

    return () => {
      isCurrent = false;
    };
  }, [id]);

  return {
    packageData,
    isLoading,
    currentImageIndex,
    setCurrentImageIndex,
    next,
    prev,
  };
};
