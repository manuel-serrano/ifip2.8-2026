/*=====================================================================*/
/*    serrano/diffusion/talk/ifip2.8-2026/slides/reincarnation.js      */
/*    -------------------------------------------------------------    */
/*    Author      :  Manuel Serrano                                    */
/*    Creation    :  Wed Mar 19 07:14:05 2025                          */
/*    Last change :  Mon Feb 16 08:45:24 2026 (serrano)                */
/*    Copyright   :  2025-26 Manuel Serrano                            */
/*    -------------------------------------------------------------    */
/*    Reincarnation                                                    */
/*=====================================================================*/

/*---------------------------------------------------------------------*/
/*    import ...                                                       */
/*---------------------------------------------------------------------*/
import * as impress from "hopimpress-0.6.*.hz";
import { LSTINPUTLISTING } from "../listings.js";
import { V } from "../utils.mjs";

export { reincarnationTerse as reincarnation };

/*---------------------------------------------------------------------*/
/*    reincarnationTerse ...                                           */
/*---------------------------------------------------------------------*/
const reincarnationTerse = <impress.slide title="Reincarnation">
   
   <div class="title">Reincarnation</div>
   
   <div class="terse">(<span class="liberty s-rule0">let</span> <V class="var signal s-rule0" id="s"/> <span class="liberty">in</span> <span class="s-rule0">!<V class="var emit" id="s"/>; <span class="yield">1</span></span><span class="r-rule0">; <V class="var read" id="s"/>.<span class="pre">pre</span> ? !<V class="var emit" id="o"/></span>, 0)<span class="loop">*</span></div>

   <div class="terse" step="4-">(<span class="liberty s-rule1">let</span> <V class="var signal s-rule1" id="s"/> <span class="liberty">in</span> <span class="s-rule1"><span class="yield">1</span></span><span class="r-rule1">; <V id="s"/>.<span class="pre">pre</span> ?</span> !<V class="var emit" id="o"/>, <span class="r-rule1">!<V class="var emit" id="s"/></span>)<span class="loop">*</span></div>

   <span step="8"/>
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
reincarnationTerse.css = <style>
.title {
   margin-bottom: 2ex;
}

.body {
   text-align: center;
   margin-left: auto;
   margin-right: autor;
}

.loop {
   color: var(--orange);
}

.pre {
   color: var(--orangedark);
}

.liberty {
   color: var(--grey);
}
      
.terse + .terse {
   margin-top: 2ex;
}

[data-step="1"] .s-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--s-rule-color);
}

[data-step="2"] .r-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="3"] .s-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="3"] .r-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-done-color);
}
   
[data-step="4"] .s-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="4"] .r-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-done-color);
}
   
[data-step="5"] .s-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="5"] .r-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-done-color);
}
   
[data-step="5"] .s-rule1 {
   text-decoration: underline;
   text-decoration-color: var(--s-rule-color);
}

[data-step="6"] .s-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="6"] .r-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-done-color);
}
   
[data-step="6"] .r-rule1 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="7"] .s-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="7"] .r-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-done-color);
}
   
[data-step="7"] .r-rule1 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-done-color);
}

[data-step="7"] .s-rule1 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="8"] .s-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}

[data-step="8"] .r-rule0 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-done-color);
}
   
[data-step="8"] .r-rule1 {
   text-decoration: underline;
   text-decoration-color: var(--r-rule-color);
}
</style>

/*---------------------------------------------------------------------*/
/*    reincarnationHiphop ...                                          */
/*---------------------------------------------------------------------*/
const reincarnationHiphop = <impress.slide title="Reincarnation">
   
   <div class="title">Reincarnation</div>
   
   <div class="scroll">
       <div class="codes">
       <div class="terse">(!<V class="var emit" id="s"/>; <span class="yield">1</span>; <V class="var read" id="s"/>.<span class="pre">pre</span> ? !<V class="var emit" id="o"/>, 0\<V class="var signal" id="s"/>)<span class="loop">*</span></div>
       <div class="code" step="1-2">
         <lstinputlisting language="hiphop" src="src/reincarnation.hh.mjs" linerange="1-15"/>
       </div>
   
       <div class="terse" step="2">(<span class="yield">1</span>; <V id="s"/>.<span class="pre">pre</span> ? !<V class="var emit" id="o"/>, !<V class="var emit" id="s"/>\<V class="var signal" id="s"/>)<span class="loop">*</span></div>
       <div class="code" step="2">
         <lstinputlisting language="hiphop" src="src/reincarnation.hh.mjs" linerange="17-31"/>
       </div>
     </div>
   </div>
   
</impress.slide>;

/*---------------------------------------------------------------------*/
/*    css ...                                                          */
/*---------------------------------------------------------------------*/
reincarnationHiphop.css = <style>
.loop {
   color: var(--orange);
}

.pre {
   color: var(--orangedark);
}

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

[data-step="2"] .codes,
[data-step="3"] .codes {
   top: -13ex;      
}
</style>

