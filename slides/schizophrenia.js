/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/schizophrenia.js      */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Mar 19 07:14:05 2025                          */
/*    Last change :  Tue Jan 20 09:15:39 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Schizophrenia                                                    */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "hopimpress-0.6.*.hz";
import { LSTINPUTLISTING } from "../listings.js";
import { V } from "../utils.mjs";

export { schizophrenia };

/*---------------------------------------------------------------------*/
/*    z                                                                */
/*---------------------------------------------------------------------*/
const ze = circuit.emit({ stroke: "var(--green)", class: "sustain-emit", box: true, x: 500, y: 200 });
const zy = circuit.pause({ stroke: "var(--blueverydark)", class: "sustain-pause", box: true, x: es.x, y: es.ly + 70});
const zn = circuit.k0({ stroke: "var(--blueverydark)", class: "sustain-nothing", box: true, x: es.x, y: es.ly + 70});
const zp = circuit.par({ stroke: "var(--blueverydark)", class: "sustain-par", box: true, x: es.x, y: es.ly + 70}, zn, zy);
const zs = circuit.seq({ stroke: "var(--red)", class: "sustain-seq", box: true, x: es.x - 250, y: es.y - 100}, ze, zp);
const zl = circuit.loop({ stroke: "var(--purpledark)", class: "sustain-loop", box: true, x: ss.x - 200, y: ss.y - 100}, zs);

/*---------------------------------------------------------------------*/
/*    schizophrenia ...                                                */
/*---------------------------------------------------------------------*/
const schizophrenia = <impress.slide title="Schizophrenia">
   
   <div class="title">Schizophrenia</div>
   
   <div class="scroll">
     <div class="codes">
   <div class="terse">(!<V id="s"/>; <span class="schizo" step="1-3">(0 | </span>1<span class="schizo" step="1-3">)</span>)*</div>
       <div class="code" step="2">
         <lstinputlisting language="hiphop" src="src/schizophrenia.hh.mjs"/>
       </div>
   
       <div class="code" step="2">

       </div>
     </div>
   </div>
   
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
schizophrenia.css = <style>
.scroll {
   overflow: hidden;
   position: absolute;
   top: 3ex;
   left: 0.2em;
   right: 0.2em;
   bottom: 0;
   height: 80%;
}
		 
.codes {
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   bottom: 0;
   transition: 1s all;
}

.terse {
   font-size: 50%;
   margin-left: auto;
   margin-right: auto;
   text-align: center;
}

span.schizo {
   font-weight: bold;
   color: var(--blueverydark);
}

pre.hiphop .fontifier-prog-reserved.fork,
pre.hiphop .fontifier-prog-reserved.par, 
pre.hiphop .fontifier-prog-reserved.fork + * + .fontifier-prog-operator {
   color: var(--blueverydark);
}

[data-step="0"] span.schizo {
   display: none;
}

[data-step="3"] .codes {
   top: -10ex;      
}
  
</style>
