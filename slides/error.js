/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/error.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Tue Jan 27 10:14:14 2026 (serrano)                */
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

export { error };

/*---------------------------------------------------------------------*/
/*    error ...                                                        */
/*---------------------------------------------------------------------*/
const error = <impress.slide title="Error">
   
   <script type="module">
     import { load as loadPDF, showPage } from "pdf-client.mjs";
     const scale = 2.5;

     loadPDF("pdf/rieg-2025.pdf")
	.then(pdf => {
	   showPage(pdf, "error-title", 1, { scale, x: -100, y: -150 });
	})
	.catch(e => {
	   console.error("*** ERROR: ", e.toString());
	});
   </script>
   
   <div class="container">
     <div class="pages" step="0-3">
       <div class="page">
         <canvas id="error-title" width="1300" height="990"/>
       </div>
     </div>
   </div>
   
   <span step="1-3"/>
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
error.css = <style>
.body {
   text-align: center;
   transition: 1s all;
}

canvas {
   background: #fff;
   z-index: -1;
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

[data-step="1"] {
   transform-origin: center center;
   transform: scale(3) translate(-250px, -50px);
}

[data-step="2"] {
   transform-origin: center center;
   transform: scale(1.5) translate(-0px, 200px);
}
</style>;

