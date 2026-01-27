/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/constructive.js       */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Tue Jan 27 10:25:07 2026 (serrano)                */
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

export { constructive };

/*---------------------------------------------------------------------*/
/*    constructive ...                                                 */
/*---------------------------------------------------------------------*/
const constructive = <impress.slide title="Constructive">
   
   <script type="module">
     import { load as loadPDF, showPage } from "pdf-client.mjs";
     const scale = 2;

     loadPDF("pdf/book.pdf")
	.then(pdf => {
	   showPage(pdf, "constructive-title", 1, { scale, x: -0, y: -400 });
	   showPage(pdf, "constructive-sem1", 64, { scale, x: 100, y: -300 });
	   showPage(pdf, "constructive-state", 86, { scale, x: 100, y: -300 });
	   showPage(pdf, "constructive-transition", 87, { scale, x: -10, y: -150 });
	   showPage(pdf, "constructive-rules", 91, { scale, x: 0, y: -450 });
	   showPage(pdf, "constructive-circuit", 104, { scale, x: 100, y: -300 });
	})
	.catch(e => {
	   console.error("*** ERROR: ", e.toString());
	});
   </script>
   
   <div class="container">
     <div class="pages" step="0-7">
       <div class="page">
         <canvas id="constructive-title" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-sem1" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-state" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-transition" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-rules" width="1300" height="990"/>
       </div>
       <div class="page">
         <canvas id="constructive-circuit" width="1300" height="990"/>
       </div>
     </div>
   </div>
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
constructive.css = <style>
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

[data-step="3"] .pages,
[data-step="4"] .pages {
   left: calc(-1300px*3 - 32px*3 - 2px*3);      
}

[data-step="4"] .pages {
   transition: 1s all;
   transform-origin: center center;
   transform: scale(1.5) translate(-250px, 20px);
}

[data-step="5"] .pages,
[data-step="6"] .pages {
   left: calc(-1300px*4 - 32px*4 - 2px*4);      
}

[data-step="6"] .pages {
   transition: 1s all;
   transform-origin: center center;
   transform: scale(1.5) translate(-750px, -100px);
}

[data-step="7"] .pages {
   left: calc(-1300px*5 - 32px*5 - 2px*5);      
}
</style>;

