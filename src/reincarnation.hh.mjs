hiphop module() {
   out O;
   
   loop {
      signal S;
      
      emit S(21);

      yield;
      
      if (S.pre) {
	 emit O(true);
      }
   }
}

hiphop module() {
   out O;
   
   loop {
      signal S;
      
      yield;
      
      
      if (S.pre) {
	 emit O(true);
      } else {
         emit S(21);
      }
   }
}
