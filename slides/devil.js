/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/devil.js              */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Oct 14 14:24:34 2015                          */
/*    Last change :  Fri Jan 16 11:36:37 2026 (serrano)                */
/*    Copyright   :  2015-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    The devil inside loop                                            */
/*=====================================================================*/
"use hopscript";

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as path from "path";
import { inriaSVG } from "../config.js";
import * as impress from "hopimpress-0.6.*.hz";

export { devil };

/*---------------------------------------------------------------------*/
/*    devil ...                                                        */
/*---------------------------------------------------------------------*/
const devil = <impress.slide title="Devil inside loop">
   <div class="container" step="0-1">
   <svg width="100%" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
  <path id="circle-path" 
        d="M 150, 150 
           m -100, 0
           a 100,100 0 1,1 200,0
           a 100,100 0 1,1 -200,0" 
        fill="transparent" stroke="none"/>

  <text>
    <textPath href="#circle-path" startOffset="0%">
      The <tspan id="devil-devil">Devil</tspan> inside <tspan id="devil-loop">Loop</tspan> >
    </textPath>
  </text>
   </svg>
   </div>
</impress.slide>;
   
/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
devil.css = <style>
.body {
   background-color: var(--greydark);
   color: var(--background);
   text-align: center;
   padding-top: 1ex;
}

div.container {
   width: 50%;
   text-align: center;
   margin-left: auto;
   margin-right: auto;
}

[data-step="1"] div.background {
   background-color: var(--greydark);
}
   
path {
   fill: transparent;
}

text {
   font-size: 40%;
   fill: var(--background);
   letter-spacing: 12px;
   transition: 1s;
   font-family: Kaffeesatz;
   font-weight: bold;
}

[data-step="1"] tspan#devil-devil {
   transition: 1s;
   fill: var(--yellow);
}

[data-step="1"] tspan#devil-loop {
   transition: 1s;
   fill: var(--red);
}
</style>;

