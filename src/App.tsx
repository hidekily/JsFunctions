import { APITester } from "./APITester";
import "./index.css";
import "./index2.css";
import { use, useEffect, useRef } from "react";
import { useImages } from "./functions/fetch";
import { galeria } from "./functions/galeria";


export function App() {
 const { 
  currentImage, 
  acceptImage, 
  rejectImage, 
  gallery, 
  stats
} = useImages();
  console.log('No componente - currentImage:', currentImage);

  useEffect(() => {
    document.title = "karina gallery";
  }, 
  []);

  // comeco do codigo
  return (
    <div>
      <div className="open" id="galeria">
        <div className="botaodagaleria">
            <a onClick={galeria} id="abutton">Galeria →</a>
        </div>
        <div className="imagensdagaleria">
          {gallery.map((imageUrl, index) => (
          <div key={index} className="gallery-item">
            <img src={imageUrl} alt={`Imagem ${index + 1}`} />
          </div>
        ))}
        </div>
      </div>

    
    <div className="box">
      {/* main content for our pics */}
      <div className="pics">
    {currentImage ? (
      <img src={currentImage} className="pic" id="picscat" />
    ) : (
      <div>não há mais imagens disponíveis</div>
    )}
  </div>
      {/* main buttons for our functions to work */}
      <div className="button-container">
        <button className="buttonfunc" id="buttonNO" onClick={rejectImage}></button>
        <button className="buttonfunc" id="button1" onClick={galeria}></button>
        <button className="buttonfunc" id="buttonYES" onClick={acceptImage}></button>
      </div>
    </div>
</div>
    
  );
}

export default App;
