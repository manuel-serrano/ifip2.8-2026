/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/ifip2.8.hop.js               */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 12:03:19 2024                          */
/*    Last change :  Mon Feb 16 07:44:08 2026 (serrano)                */
/*    Copyright   :  2024-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    IFIP 2.8 presentation                                            */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    imports                                                          */
/*---------------------------------------------------------------------*/
import { name, slideWidth, slideHeight } from "./config.js";

import * as fontifier from "@hop/fontifier";
import * as impress from "@hop/hopimpress";
import * as path from "path";
import * as circuit from "@hop/hiphop/doc/circuit/circuit.mjs";

/*---------------------------------------------------------------------*/
/*    longVersion                                                      */
/*---------------------------------------------------------------------*/
let longVersion = process.VERSION === "long";

/*---------------------------------------------------------------------*/
/*    R ... hop resolver                                               */
/*---------------------------------------------------------------------*/
//const R = new hop.Resolver(import.meta.url);
const R = {
   resolve: file => require.resolve(file)
};

/*---------------------------------------------------------------------*/
/*    ifip ...                                                         */
/*---------------------------------------------------------------------*/
service ifip(o) {
   if (o && o.longVersion === "false") longVersion = false;
   
   const s = slides(slideWidth, slideHeight);
   const svc = service(id) {
      hop.broadcast("hopimpress", { goto: id });
   };

   return <impress.html>

     <head css=${impress.cssCover}
	   include="hop-window"
           title=${name}
	   idiom="scheme"
	   jscript=${[impress.jscript]}/>

     <script type="importmap"> {
        "imports": {
           "@hop/hop": "${R.resolve('@hop/hop/client.mjs')}",
           "@hop/hiphop": "${R.resolve('@hop/hiphop/hiphop-client.mjs')}"
        }
     }
     </script>

     <script type="module">
        import { ReactiveMachine } from "@hop/hiphop";
        import { server } from "@hop/hop";
        window.mach = mach;

        // needed for backward compatibility with pre-es6 modules
        hop.server = server;
     </script>
   
     <impress.cover title=${name} src=${ifipslides}>
       <ol>
	 ${ impress.slideNodes(s)
	    .map(function(x, idx=undefined, arr=undefined) {
	       const title = x[ "data-hopimpress-title" ];
	       return <li onclick=~{${svc}(${x.id}).post()} >
                   ${title ? title : x.id}
	       </li>
	    } )
	  }
       </ol>
     </impress.cover>
   </impress.html>;
}

/*---------------------------------------------------------------------*/
/*    ifipslides ...                                                   */
/*---------------------------------------------------------------------*/
service ifipslides(o) {
   var width = o && "width" in o ? o.width : slideWidth;
   var height = o && "height" in o ? o.height : slideHeight;

   return <html>
     <head css=${[fontifier.css,
	          impress.css,
		  circuit.css,
	          ifip.resource("ifip2.8.hss")]}
	   idiom="scheme"
	   include="hop-canvas"
	   script=${[impress.jscript]}/>

     <impress.panel id="panel" controls=${false}/>

     <script type="importmap"> {
        "imports": {
           "@hop/hop": "${R.resolve('@hop/hop/client.mjs')}",
           "@hop/hiphop": "${R.resolve('@hop/hiphop/hiphop-client.mjs')}",
	   "pdfjs.mjs": "${R.resolve('pdfjs-dist/legacy/build/pdf.mjs')}",
	   "pdf.worker.mjs": "${R.resolve('pdfjs-dist/legacy/build/pdf.worker.mjs')}",
	   
	   "pdf-client.mjs": "${R.resolve('./pdf-client.mjs')}"
        }
     }
     </script>
      
     <script type="module">
         import { init } from "pdf-client.mjs";
         init({"pdf/rieg-2025.pdf": ${R.resolve('./pdf/rieg-2025.pdf')}});
         init({"pdf/book.pdf": ${R.resolve('./pdf/EsterelConstructiveBook.pdf')}});
     </script>
      
     ${slides(width, height)}
     
   </html>
}

/*---------------------------------------------------------------------*/
/*    log ...                                                          */
/*---------------------------------------------------------------------*/
service log(text) {
   console.log(text);
}

/*---------------------------------------------------------------------*/
/*    SLIDESSTYLE ...                                                  */
/*---------------------------------------------------------------------*/
function SLIDESSTYLE(attrs, ... nodes) {
   const ratio = (attrs.width / 1920);
   
   return <style>
:root {
  --slideWidth: ${attrs.width}px;
  --slideHeight: ${attrs.height}px;
  --listingFontSize: ${ratio * 44}px;
  --fontSize: ${ratio * 128}px;
}
 </style>;
}

/*---------------------------------------------------------------------*/
/*    slides ...                                                       */
/*---------------------------------------------------------------------*/
function slides(width, height) {
   console.log( `generating slides ${new Date().toString()} (${width}x${height})...` );

   return <impress.impress width=${width} height=${height}>
     
      <slidesStyle width=${width} height=${height}/>

      <impress.row class="row-stack" data-x=0 data-y=0>
        ${title}
        ${reactive}
        ${esterel}
        ${model}
        ${hiphop}
        ${terse}
        ${constructive}
      </impress.row>
   
      <impress.row class="row-stack" data-x=${1 * (width + 128)} data-y=0>
        ${compilation}
        ${api}
        ${nothing}
        ${emit}
        ${pause}
        ${seq}
        ${par}
        ${loop}
        ${prog}
        ${sustain}
      </impress.row>

      <impress.row class="row-stack" data-x=${2 * (width + 128)} data-y=0>
       	${devil}
       	${reincarnation}
       	${schizophrenia}
       	${cure}
      </impress.row>
      
      <impress.row class="row-stack" data-x=${3 * (width + 128)} data-y=0>
       	${bug}
       	${proof}
       	${testing}
       	${haystack}
       	${error}
      </impress.row>
      
      <impress.row class="row-stack" data-x=${4 * (width + 128)} data-y=0>
        ${conclusion}
       	${calibration}
      </impress.row>
      
   </impress.impress>
}

// chapter 1
import { title } from "./slides/title.js";
import { reactive } from "./slides/reactive.js";
import { esterel } from "./slides/esterel.js";
import { model } from "./slides/model.js";
import { hiphop } from "./slides/hiphop.js";
import { terse } from "./slides/terse.js";
import { constructive } from "./slides/constructive.js";

// chapter 2
import { compilation } from "./slides/compilation.js";
import { api } from "./slides/api.js";
import { nothing } from "./slides/nothing.js";
import { emit } from "./slides/emit.js";
import { pause } from "./slides/pause.js";
import { seq } from "./slides/seq.js";
import { par } from "./slides/par.js";
import { loop } from "./slides/loop.js";
import { sustain } from "./slides/sustain.js";
import { prog } from "./slides/prog.js";

// chapter 3
import { devil } from "./slides/devil.js";
import { reincarnation } from "./slides/reincarnation.js";
import { schizophrenia } from "./slides/schizophrenia.js";
import { cure } from "./slides/cure.js";

// chapter 4
import { bug } from "./slides/bug.js";
import { proof } from "./slides/proof.js";
import { testing } from "./slides/testing.js";
import { haystack } from "./slides/haystack.js";
import { error } from "./slides/error.js";

// conclusion
import { conclusion } from "./slides/conclusion.js";
import { calibration } from "./slides/calibration.js";
   
console.log("browse:")
console.log(`http://localhost:${hop.port}/hop/ifip`);
