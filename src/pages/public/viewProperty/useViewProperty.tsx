import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Property } from '@/types/types';
import { propertyService } from '@/services/propertyServices';

export const useViewProperty = () => {
  const { slug } = useParams();
  // The result is kept with the id it was loaded for: this page stays mounted
  // when the menu links to another one, and must never show the old data there
  const [loaded, setLoaded] = useState<{
    id: string | undefined;
    data: Property | null;
  } | null>(null);
  const [index, setIndex] = useState<number>(0);
  const id = slug?.split('-').pop();
  const isLoading = loaded === null || loaded.id !== id;
  const property = isLoading ? null : loaded.data;

  const images = property?.property_images || [];

  const next = () => {
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    let isCurrent = true;

    const load = async () => {
      let data: Property | null = null;
      try {
        const res = await propertyService.getOne(Number(id));
        // Anything without an id (e.g. an HTML error page) is not a result
        data = res.data?.id ? res.data : null;
      } catch (err) {
        console.error('Getting property error', err);
      }
      // Ignore a slow answer for a page the visitor already left
      if (!isCurrent) return;
      setIndex(0);
      setLoaded({ id, data });
    };
    load();

    return () => {
      isCurrent = false;
    };
  }, [id]);

  return {
    property,
    index,
    next,
    prev,
    setIndex,
    isLoading,
  };
};
