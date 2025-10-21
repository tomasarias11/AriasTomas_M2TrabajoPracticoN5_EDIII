import Testimonio from './componentes/Testimonio';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Testimonios de nuestros alumnos</h1>

      <Testimonio
        nombre="Shawn Wang"
        pais="Singapur"
        imagen="shawn"
        cargo="Ingeniero de Software"
        empresa="Amazon"
        testimonio="Fue increíble aprender React y poder cambiar de carrera."
      />

      <Testimonio
        nombre="Sarah Chima"
        pais="Nigeria"
        imagen="sarah"
        cargo="Ingeniera de Software"
        empresa="ChatDesk"
        testimonio="Aprender React me permitió conseguir un empleo que amo."
      />

      <Testimonio
        nombre="Emma Bostian"
        pais="Suecia"
        imagen="emma"
        cargo="Ingeniera Front-End"
        empresa="Spotify"
        testimonio="Gracias a React pude mejorar mis habilidades y crecer profesionalmente."
      />
    </div>
  );
}

export default App;
