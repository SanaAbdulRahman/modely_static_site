
import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { MessageSquare, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const whatsappNumber = "+1234567890";
  const message = encodeURIComponent(`Hi, I'm interested in the ${product.name}. Please share more details.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <motion.div
      className="bg-brand-primary dark:bg-[#2a2a2a] rounded-lg overflow-hidden shadow-md hover:shadow-xl dark:shadow-black/30 flex flex-col border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
        <span className="absolute top-3 right-3 bg-brand-accent/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full">{product.category}</span>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-brand-text dark:text-white pr-2">{product.name}</h3>
            <p className="text-lg font-semibold text-brand-accent flex-shrink-0">${product.price.toLocaleString()}</p>
        </div>
        <p className="text-brand-text-secondary dark:text-gray-400 text-sm flex-grow mb-4">{product.description}</p>
        <div className="mt-auto flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 text-center bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
          >
            <MessageSquare size={16} /> Enquire
          </a>
          <button
            onClick={() => onViewDetails(product)}
            className="flex-1 flex items-center justify-center gap-2 bg-brand-accent hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
          >
            <Eye size={16} /> Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
