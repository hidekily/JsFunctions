import { useState, useEffect } from 'react';

// Importe o JSON diretamente (coloque na pasta src/)
// import imageData from '../data.json';

// Por enquanto, mantenha os dados aqui, mas estruturado como JSON
const imageData = {
  images: [
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758995521/618a5ebbf643de99b11e0681ef33e955_qs9gjx.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758995422/703b2dea849381d487a5a9cec1629f93_ef2hf2.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758995397/a0f3d39747def31a94a0c02b47178e2c_yjsxzs.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758995381/add601b1435187a27907bbf8041b022d_noonqm.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758995310/400520d4effc43f39d863ea474f8d77e_aycpym.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758995180/25ac519548cc93d9a4005cfae1365fec_wg0v3a.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758995058/9d7bc3f164bdb6ad2c5c4c57df061da3_ahmfuh.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994933/19d687356d462e5790beda5f9bdcc116_wenaoe.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994928/1ae7e101d637c5fd829d6c7ebc1303d1_yeh9nh.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994744/0fc7539ed5fad02dec1b60180bd7ac66_nitwlh.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994704/9cc31e1435e0338d074f643a9189d584_b3y3cl.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994380/0fa0db2911d2f363959de0799c936fcc_dibkgz.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994699/aa73d39c2b9d77313d8f853bc4b028de_ymg5yf.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994207/0dbf64fbbef02df4f02f57f2538d654e_lo5ibh.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994202/4d0d6ed914cbec0c12ec37889b7134ec_mm83yi.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994134/a58ea913a60666fc42172c55c16f7729_bpvxpr.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994108/81cd5d593e6d4c6931c096ea6d727f09_vt7ket.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994085/5dd88f7ad714fe46656aa41047197c61_iuqgmt.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758994037/cec0b638d702a8c321a2359bea6d5ccf_wc3vrv.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758993951/81f5812784414f554c1d27eed3e5e1c7_noygtu.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758993924/906bdd7a023ea66a199060779d0cabb0_bk8ugr.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758993889/12bb5b895ecc7039e8885dd565f3e911_q58nh7.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758993398/aa036d5f517f864836aad65e3db4b2ac_gnzwhv.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758993353/353e412fe24c9f6d9e4d162e33361c61_cudaf6.jpg",
    "https://res.cloudinary.com/dy26ahtik/image/upload/v1758993131/1a7acbe3a7e928887b3668d4b7f73dd0_bpnyhd.jpg"
  ]
};

// Função para "buscar" imagens (simulando async)
const fetchImages = async () => {
  try {
    console.log('Carregando imagens do JSON...');
    // Simula um pequeno delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Imagens carregadas:', imageData.images);
    return imageData.images;
  } catch (error) {
    console.error('Erro ao carregar imagens:', error);
    return [];
  }
};

// Função para pegar imagem aleatória
const getRandomImage = (images) => {
  if (images.length === 0) return '';
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
};

export function useImages() {
  const [currentImage, setCurrentImage] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [allImages, setAllImages] = useState([]);
  const [availableImages, setAvailableImages] = useState([]); // Imagens ainda não aceitas
  const [gallery, setGallery] = useState([]); // Imagens aceitas
  const [rejectedImages, setRejectedImages] = useState([]); // Imagens rejeitadas (podem voltar)

  useEffect(() => {
    const loadImages = async () => {
      console.log('Carregando imagens...');
      const images = await fetchImages();
      console.log('Imagens carregadas:', images);
      
      setAllImages(images);
      setAvailableImages(images); // Inicialmente todas estão disponíveis
      
      if (images.length > 0) {
        const randomIndex = Math.floor(Math.random() * images.length);
        const randomImage = images[randomIndex];
        console.log('Imagem inicial selecionada:', randomImage, 'Índice:', randomIndex);
        setCurrentImage(randomImage);
        setCurrentImageIndex(randomIndex);
      }
    };
    
    loadImages();
  }, []);

  // Debug: monitorar mudanças
  useEffect(() => {
    console.log('currentImage:', currentImage);
    console.log('Gallery:', gallery.length, 'itens');
    console.log('Available:', availableImages.length, 'itens');
  }, [currentImage, gallery, availableImages]);

  const changeImage = () => {
    console.log('Tentando mudar imagem...');
    console.log('Imagens disponíveis:', availableImages.length);
    
    if (availableImages.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableImages.length);
      const newImage = availableImages[randomIndex];
      const originalIndex = allImages.indexOf(newImage);
      
      console.log('Nova imagem selecionada:', newImage);
      setCurrentImage(newImage);
      setCurrentImageIndex(originalIndex);
    } else {
      console.log('Nenhuma imagem disponível');
      setCurrentImage('');
    }
  };

  // ACEITAR - vai para galeria e remove das disponíveis
  const acceptImage = () => {
    if (currentImage) {
      console.log('Aceitando imagem:', currentImage);
      
      // Adiciona à galeria
      setGallery(prev => [...prev, currentImage]);
      
      // Remove das disponíveis
      setAvailableImages(prev => prev.filter(img => img !== currentImage));
      
      // Remove dos rejeitados se estiver lá
      setRejectedImages(prev => prev.filter(img => img !== currentImage));
      
      // Carrega próxima imagem
      changeImage();
    }
  };

  // REJEITAR - pode aparecer novamente
  const rejectImage = () => {
    if (currentImage) {
      console.log('Rejeitando imagem:', currentImage);
      
      // Adiciona aos rejeitados (opcional, para controle)
      setRejectedImages(prev => {
        if (!prev.includes(currentImage)) {
          return [...prev, currentImage];
        }
        return prev;
      });
      
      // Carrega próxima imagem (não remove das disponíveis)
      changeImage();
    }
  };

  return {
    currentImage,
    currentImageIndex,
    allImages,
    availableImages,
    gallery,
    rejectedImages,
    changeImage,
    acceptImage,
    rejectImage,
    // Para debug (not using)(nao estou usando)
    stats: {
      total: allImages.length,
      available: availableImages.length,
      inGallery: gallery.length,
      rejected: rejectedImages.length
    }
  };
}

