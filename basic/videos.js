  const str = `<ul>
  <li data-time="5:17">Flexbox Video</li>
  <li data-time="8:22">Flexbox Video</li>
  <li data-time="3:34">Redux Video</li>
  <li data-time="5:23">Flexbox Video</li>
  <li data-time="7:12">Flexbox Video</li>
  <li data-time="7:24">Redux Video</li>
  <li data-time="6:46">Flexbox Video</li>
  <li data-time="4:45">Flexbox Video</li>
  <li data-time="4:40">Flexbox Video</li>
  <li data-time="7:58">Redux Video</li>
  <li data-time="11:51">Flexbox Video</li>
  <li data-time="9:13">Flexbox Video</li>
  <li data-time="5:50">Flexbox Video</li>
  <li data-time="5:52">Redux Video</li>
  <li data-time="5:49">Flexbox Video</li>
  <li data-time="8:57">Flexbox Video</li>
  <li data-time="11:29">Flexbox Video</li>
  <li data-time="3:07">Flexbox Video</li>
  <li data-time="5:59">Redux Video</li>
  <li data-time="3:31">Flexbox Video</li>
</ul>`;

// TODO: Necesito una funcion que sume en segundos el tiempo total de los videos de Flexbox
// Tip: Obtener un array objetos, que cada elemento sea un video
// Tip: Puedo utilizar split para separar el string en partes, y luego map para transformar cada parte en un objeto 
// Tip2: Usar el map para transformar cada elemento del array en un objeto
//console.log(str.split("\n"));

function separarTiempoVideo() {
const videosSeparados = str.split("\n");
  videosSeparados.pop();
  videosSeparados.shift();
  return videosSeparados;
}

const videosSeparados = separarTiempoVideo();
const videosFlexbox = videosSeparados.filter(video => video.includes("Flexbox")); 

console.log(videosFlexbox)