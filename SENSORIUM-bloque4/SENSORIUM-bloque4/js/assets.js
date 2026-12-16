(function(){'use strict';
const root='https://raw.githubusercontent.com/serflexadmin-ui/Once/Simulador-Sensorium/';
const reusable='https://raw.githubusercontent.com/serflexadmin-ui/Once/Recursos-reutilizables/';
const files=Object.freeze({
  "A00": "A00_mateo_referencia_maestra.png",
  "A01": "A01_mateo_presentacion.png",
  "A02": "A02_mateo_preocupacion.png",
  "A03": "A03_mateo_cansancio_visual.png",
  "A04": "A04_mateo_explicando.png",
  "A05": "A05_mateo_reflexion.png",
  "A06": "A06_mateo_revelacion.png",
  "A07": "A07_mateo_satisfaccion.png",
  "A08": "A08_mateo_estudiando.png",
  "A09": "A09_mateo_pausa_activa.png",
  "A10": "A10_mateo_escuchando.png",
  "B01": "B01_habitacion_maestra.png",
  "B02": "B02_habitacion_diurna.png",
  "B03": "B03_habitacion_nocturna.png",
  "B04": "B04_escritorio_frontal.png",
  "B05": "B05_escritorio_lateral.png",
  "B06": "B06_mateo_estudiando_noche.png",
  "B07": "B07_mateo_observando_habitacion.png",
  "B08": "B08_habitacion_reorganizada.png",
  "C01": "C01_ojo_retina.png",
  "C02": "C02_cerebro_pineal.png",
  "C03": "C03_sistema_nervioso.png",
  "C04": "C04_neurona_multipolar.png",
  "C05": "C05_sinapsis_quimica.png",
  "C06": "C06_union_neuromuscular.png",
  "C07": "C07_anatomia_funcional.png",
  "C08": "C08_mecanismo_rotativo.png",
  "D01": "D01_lampara.png",
  "D02": "D02_telefono.png",
  "D03": "D03_ventilador.png",
  "D04": "D04_portatil.png",
  "D05": "D05_elevador_portatil.png",
  "D06": "D06_teclado_externo.png",
  "D07": "D07_soporte_lumbar.png",
  "D08": "D08_reposapies.png",
  "D09": "D09_silla_regulable.png",
  "D10": "D10_persiana.png",
  "D11": "D11_soporte_documentos.png",
  "D12": "D12_reloj_digital.png",
  "D13": "D13_cuaderno_estudio.png",
  "E01": "E01_mateo_configuracion_inicial.png",
  "E02": "E02_mateo_pantalla_elevada.png",
  "E03": "E03_mateo_teclado_independiente.png",
  "E04": "E04_mateo_apoyo_lumbar.png",
  "E05": "E05_mateo_apoyo_pies.png",
  "E06": "E06_mateo_configuracion_integrada.png",
  "F01": "F01_simbolo_sensorium.png",
  "F02": "F02_portada_sensorium.png",
  "F03": "F03_insignia_biodiseno_empatico.png"
});
const milo=Object.freeze({
  "curioso": "Milo Curioso, ceja ligeramente levantada.png",
  "explica": "Milo Explicando con ambas manos.png",
  "escucha": "Milo Escuchando atentamente.png",
  "idea": "Milo Dedo índice levantado.png",
  "invita": "Milo Extendiendo una mano como invitación a continuar..png",
  "aprueba": "Milo Gesto de aprobación.png"
});
const fallback={A00:'A00_mateo_referencia_maestra.png.png',E06:'Mateo se estira en su estudio.png'};
const url=id=>files[id]?root+encodeURIComponent(files[id]):milo[id]?reusable+encodeURIComponent(milo[id]):'';
function bind(scope=document){scope.querySelectorAll('img[data-asset]').forEach(img=>{if(img.dataset.bound)return;img.dataset.bound='1';const id=img.dataset.asset;img.addEventListener('error',()=>{if(fallback[id]&&!img.dataset.retry){img.dataset.retry='1';img.src=root+encodeURIComponent(fallback[id]);return;}img.hidden=true;img.parentElement.classList.add('asset-unavailable');if(img.alt){const msg=document.createElement('small');msg.className='muted';msg.textContent='Imagen no disponible: '+img.alt;img.after(msg);}});img.src=url(id);});}
window.SensoriumAssets=Object.freeze({files,milo,url,bind});})();
