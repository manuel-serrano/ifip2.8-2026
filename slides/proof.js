/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/proof.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Mon Jan 26 08:18:12 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    The proof inside loop                                            */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as path from "path";
import { inriaSVG } from "../config.js";
import * as impress from "hopimpress-0.6.*.hz";

export { proof };

/*---------------------------------------------------------------------*/
/*    proof ...                                                        */
/*---------------------------------------------------------------------*/
const proof = <impress.slide title="Proof">
   
   <script type="module">
     import { load as loadPDF, showPage } from "pdf-client.mjs";
     const scale = 2.5;

     loadPDF("pdf/rieg-2025.pdf")
	.then(pdf => {
	   showPage(pdf, "proof-title", 1, { scale, x: -100, y: -150 });
	   showPage(pdf, "proof-chain", 7, { scale, x: -100, y: -100 });
	   showPage(pdf, "proof-state", 23, { scale, x: -100, y: -150 });
	   showPage(pdf, "proof-api", 28, { scale, x: -100, y: -950 });
	   showPage(pdf, "proof-notation", 31, { scale, x: -100, y: -150 });
	   showPage(pdf, "proof-circuit", 34, { scale, x: -100, y: -950 });
	   showPage(pdf, "proof-theorem", 47, { scale, x: -100, y: -850 });
	})
	.catch(e => {
	   console.error("*** ERROR: ", e.toString());
	});
   </script>
   
   <div class="container">
     <div class="pages" step="0-6">
       <div class="page">
         <canvas id="proof-title" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="proof-chain" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="proof-state" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="proof-api" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="proof-circuit" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="proof-notation" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="proof-theorem" width="1300" height="990"/>
       </div>
     </div>
   </div>
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
proof.css = <style>
.body {
   text-align: center;
}

canvas {
   background: #fff;
}

div.container {
   border: 1px solid var(--border);
   overflow: hidden;
   position: relative;
   top: 0.8ex;
   bottom: 0;
   height: 90%;
   width: 1300px;
   margin-left: auto;
   margin-right: auto;
   background: #fff;
}

.pages {
   text-wrap: nowrap;
   position: absolute;
   top: 0;
   left: 0;
   margin: 0;
   padding: 0;
   transition: 1s all;
}

.page {
   text-align: center;
   display: inline-block;
   padding-right: 16px;
}

[data-step="1"] .pages {
   left: calc(-1300px - 32px - 2px);      
}
[data-step="2"] .pages {
   left: calc(-1300px*2 - 32px*2 - 2px*2);      
}
[data-step="3"] .pages {
   left: calc(-1300px*3 - 32px*3 - 2px*3);      
}
[data-step="4"] .pages {
   left: calc(-1300px*4 - 32px*4 - 2px*4);      
}
[data-step="5"] .pages {
   left: calc(-1300px*5 - 32px*5 - 2px*5);      
}
[data-step="6"] .pages {
   left: calc(-1300px*6 - 32px*6 - 2px*6);      
}
</style>;

