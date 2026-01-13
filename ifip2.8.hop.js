/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/ifip2.8.hop.js               */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 12:03:19 2024                          */
/*    Last change :  Mon Jan 12 13:07:43 2026 (serrano)                */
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
        }
     }
     </script>

     <script type="module">
        import { ReactiveMachine } from "@hop/hiphop";
        import { mach } from "src/traffic.mjs";
        import { solve } from "src/sudoku.mjs";
        import { server } from "@hop/hop";
        import tippy from "tippy.js";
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
        }
     }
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
        ${hhcomp}
        ${api}
        ${pause}
        ${seq}
        ${c}
        ${fixnum}
        ${tagging}
      </impress.row>
     
      <impress.row class="row-stack" data-x=${width + 128} data-y=0>
	${flonum}
	${nan}
	${nun}
      </impress.row>
      
      <impress.row class="row-stack" data-x=${2 * (width + 128)} data-y=0>
       	${fst}
       	${fl}
       	${flc}
       	${lowb}
       	${highb}
       	${fstimpl}
       	${perf}
      </impress.row>

      <impress.row class="row-stack" data-x=${(longVersion ? 4 : 3) * (width + 128)} data-y=0>
       	${conclusion}
       	${calibration}
      </impress.row>
      
   </impress.impress>
}

// chapter 1
import { title } from "./slides/title.js";

import { hhcomp } from "./slides/hhcomp.js";
import { api } from "./slides/api.js";
import { pause } from "./slides/pause.js";
import { seq } from "./slides/seq.js";





import { c } from "./slides/c.js";
import { fixnum } from "./slides/fixnum.js";
import { tagging } from "./slides/tagging.js";

// chapter 2
import { flonum } from "./slides/flonum.js";
import { nan } from "./slides/nan.js";
import { nun } from "./slides/nun.js";

// chapter 3
import { fst } from "./slides/fst.js";
import { fl } from "./slides/fl.js";
import { flc } from "./slides/flc.js";
import { lowb } from "./slides/lowb.js";
import { highb } from "./slides/highb.js";
import { fstimpl } from "./slides/fstimpl.js";
import { perf } from "./slides/perf.js";

// conclusion
import { conclusion } from "./slides/conclusion.js";
import { calibration } from "./slides/calibration.js";
   
console.log("browse:")
console.log(`http://localhost:${hop.port}/hop/ifip`);
