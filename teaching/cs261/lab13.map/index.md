## CS 261 - Computer Science II

### Lab 13: HashMaps - Open-Addressing Implementation

This week you'll implement the open-addressing version of a `HashMap` from scratch, and testing its performance, verifying that it does indeed support `O(1)`-time search/insert when space is effectively being traded for time. 

![](figures/Lab11OA.png)


#### Required Files
The following file(s) have been provided for this lab.
- [Lab_MapLab.zip](Lab_MapLab.zip)


#### Part I: Open Addressing

- Start by downloading the lab project, extract its contents, and open it in your editor. First, you'll find two interfaces. The `MapInt` interface, which extends the `MapPerf` interface, contains a reduced set of methods that must be implemented (same as we saw in lecture), and the `MapPerf` interface contains methods that will let us evaluate the performance of the HashMap. The `OpenMap` class implements `MapInt`, which by extension means that it must also implement `MapPerf`. There's also an Experiment class that we'll fill out later.

- Look through `OpenMap`, which is supposed to implement the open-addressing map that we've been studying in lecture. Focus on the inner class, `Entry<K,V>`, which encapsulates a key-value pair of type `K` and `V`, respectively. Recall that an inner class' fields are accessible anywhere from the outer class. Now notice that the inner class, as well as both of its instance variables are declared as `protected`. This implies that the inner class and its fields are also accessible from any subclass of `OpenMap` too. (Remember that for later.)

  - You'll see that there's a "probes" instance variable, which will help us count the number of "probes" needed when there is a collision. This is a way for us to verify the performance of our HashMap.

- Read through the `get()` method, which implements the "Linear Probing" algorithm, and make sure you understand it fully: We first calculate the index based on the "hash code" of the given `key` and (possibly) perform a linear probing of the array to search for the `key`. This method then returns the corresponding value when you find the key, or `null` if the key isn't found. Note that at the top of every loop iteration, I increment the number of probes for accounting purposes.

- Read through the `put()` method, which behaves a lot like `get()`. Recall from lecture that you need to do a couple of things:

  - The index into the array should be calculated the same way as in `get()`.

  - Next, check to see if that location is `null`. If it is, then create a new key-value `Entry` and put it there. If not, you need to perform Linear Probing: increment the array index until: (1) you come across a `null`, or (2) you find the given `key`. (You may have to "wrap around" to the beginning of the hash table as you search.) If you come across a null, insert the `Entry`, increment `size`, and return `null`. If you find the key, replace the value, and return the old value. If the table is full, you should return null.

    ```java
    MapInt<String,Double> map = new OpenMap<>(6);
    map.put("David", 4.0);
    map.put("Aaron", 3.2);
    map.put("Brad", 3.9);
    map.put("Adam", 3.2);
    map.put("Tony", 3.0);
    map.put("Jan", 2.7);
    System.out.println(map.toString()); 
    > [Adam=3.2, Jan=2.7, Tony=3.0, Aaron=3.2, David=4.0, Brad=3.9]

    map.put("Jack", 3.0);    // <--- problem!! This causes an infinite loop!
    ```

- Take a moment to think about why the insertion of Jack would lead to an infinite loop. If the table is full of entries, then your code will continuously wrap around. Add in the necessary edits to avoid this scenario. Keep track of the entries that have been seen in the loop. If `idx` ever wraps back around the original position, then throw a new `IllegalArgumentException()` complaining that the table is full. After making this minor fix, you should be able to insert Jack from the above code sample without encountering an infinite loop. Ensure that this works! Print out the map and make sure Jack is in there!

    ```java
    MapInt<String,Double> map = new OpenMap<>(6);
    map.put("David", 4.0);
    map.put("Aaron", 3.2);
    map.put("Brad", 3.9);
    map.put("Adam", 3.2);
    map.put("Tony", 3.0);
    map.put("Jan", 2.7);

    map.put("Jack", 3.0);
    > IllegalArgumentException (Table is full: 6)
    ```


- Next, read over the `toString()` method, which should return a string containing all the key-value entries stored in the map. Recall that maps do not guarantee a particular order on its entries, so don't be surprised if your output is in a different order than mine:

  ```java
  MapInt<String,Double> map = new OpenMap<>(6);
  map.put("David", 4.0);
  map.put("Aaron", 3.2);
  map.put("Brad", 3.9);
  map.put("Adam", 3.2);
  map.put("Tony", 3.0);
  map.put("Jan", 2.7);

  System.out.println(map.toString());
  > [Adam=3.2, Jan=2.7, Tony=3.0, Aaron=3.2, David=4.0, Brad=3.9]

  double x = map.get("Tony");
  double y = map.get("Aaron");
  System.out.println((x+y)/2.0);
  > 3.1

  map.put("Jan", 2.5);
  System.out.println(map.toString());
  > [Adam=3.2, Jan=2.5, Tony=3.0, Aaron=3.2, David=4.0, Brad=3.9]
  ```

- Implement the `V remove(K key)` method. It uses the same linear-probing pattern as `get()`. If you come across a `null`, then simply return `null`, because it indicates that an entry with the key was not found. If the key is found, you *cannot* simply set the array entry to `null` because it breaks the linear-probing algorithm you use for both `get()` and `put()`. Instead,  you *must* keep the `Entry` in place, but just set the key portion of the Entry to `null`. This renders that entry to be a **tombstone** entry -- dead, but needs to stay so that the entry "chain" survives.
  - Don't forget to return the value.

- **Updating put():** After you've implemented and tested `remove(K key)`, you have to go back and update the `put()` method to account for the presence of tombstones. It needs to check for the tombstone `key`, and if found, it can place a new entry there. Remember that you can't just stop probing as soon as you find the tombstone entry. Bookmark the location of the first tombstone you find, and keep probing, because the `key` might actually be further down. If you continue probing and find a `null` entry, then go back to the first tombstone you found, and place the new entry there. 

  There's another issue. You need to take care to ensure that tombstones aren't interpreted to be valid entries. In the code below, after the removal of Brad, you *still* have 6 entries, one of which is "tombstoned." Then when you go to insert Jack, your map should *not* complain that it's full, even if it wraps around!

  ```java
  MapInt<String,Double> map = new OpenMap<>(6);
  map.put("David", 4.0);
  map.put("Aaron", 3.2);
  map.put("Brad", 3.9);
  map.put("Adam", 3.2);
  map.put("Tony", 3.0);
  map.put("Jan", 2.7);

  map.remove("Brad");
  System.out.println(map.toString());
  > [Adam=3.2, Jan=2.7, Tony=3.0, Aaron=3.2, David=4.0]

  map.put("Jack", 3.0);
  System.out.println(map.toString());
  > [Adam=3.2, Jan=2.7, Tony=3.0, Aaron=3.2, David=4.0, Jack=3.0]

  /* now it's full! */
  map.put("Erin", 4.0);
  > IllegalArgumentException (Table is full: 6)
  ```


- You also need to update the code for `keySet()`, `values()`, and `toString()` so that tombstone entries are not included!


#### Part II: Understanding Load Factor
- Now let us talk about the `MapPerf` implementations. There's a `getLoadFactor()` method that is intended to return a value between 0 and 1, indicating the ratio between the number of stored entries and the capacity of the underlying array. A load factor of 0 means that the underlying `table[]` array is completely empty, and 1 means it's full. Test the put/remove methods in `OpenMap` to ensure that the load factor returned correctly by `getLoadFactor()`.

  ```java
  // Just enough capacity to hold all entries..
  MapInt<String,Double> map = new OpenMap<>(6);
  map.put("David", 4.0);
  map.put("Aaron", 3.2);
  map.put("Brad", 3.9);
  map.put("Adam", 3.2);
  System.out.println("Load factor: " + map.getLoadFactor());
  > Load factor: 0.6666666666666666

  map.put("Tony", 3.0);
  map.put("Jan", 2.7);
  System.out.println("Load factor: " + map.getLoadFactor());
  > Load factor: 1.0
  ```

- The `OpenMap` class also has methods that are supposed to track and report how many "probes" have been done. The `getProbes()` and `resetProbes()` methods are provided. We define a probe to be a loop iteration taken to search for the key. In the illustration given in the Overview section above, it takes one probe to lookup `"David."` It would take 4 probes to lookup `"Tony."`

- You need to ensure that the `put()` and `remove()` methods increment the number of probes at the top of each loop iteration.

  ```java
  // Just enough capacity to hold all entries..
  MapInt<String,Double> map = new OpenMap<>(6);
  map.put("David", 4.0);
  map.put("Aaron", 3.2);
  map.put("Brad", 3.9);
  map.put("Adam", 3.2);
  map.put("Tony", 3.0);
  map.put("Jan", 2.7);
  System.out.println("Probes: " + map.getProbes() + "\n");
  > Probes: 17

  map.resetProbes();  // reset
  map.put("Adam", 4.0);
  System.out.println("Adam: " + map.get("Adam"));
  > Adam: 4.0

  System.out.println("Tony: " + map.get("Tony"));
  > Tony: 3.0

  System.out.println("Jan: " + map.get("Jan"));
  > Jan: 2.7

  System.out.println("Probes: " + map.getProbes() + "\n");
  > Probes: 10
  ```

  Do some more testing to verify that your load factor and probe-counting code works as expected. (You don't have to write test code — testing via the code pad or point-and-click is enough.)

#### Part III: Experimentation
Now it's time to see how fast the hash table is! With credit to Donald Knuth, here's the formula that predicts the average number of probes needed per operation, as a function of the current load factor of the map, $$L = n/m$$, where $$n$$ is number of entries in the HashMap, and $$m$$ is the array size:

$$T(n) = \frac{1}{2}\left(1 + \frac{1}{1-L}\right)$$

The table below is lifted from the book, showing some predicted values of $$T(n)$$ (ignore the right-hand section of this table -- those are for the entry-chained implementation of the HashMap, which we talked about, but is not the focus of this Lab).

<img src="figures/KnuthTable.png" width="70%" />

- Check out the definition of `fillAndTest()` in the `Experiment` class. It takes a `MapInt` object and a target load factor, adds random entries into the map until it reaches the desired load factor, then prints the average number of probes required to do a bunch of `get` calls (this is defaulted to 1000 calls). Notice we're inputting maps that map `Strings` to `Strings` to keep things simple. 

- Now check out `Experiment`'s main method, where I've left some code that creates an `OpenMap` and passes it to `fillAndTest()`. See how many probes are required for a load factor of 0.75. Are your probes a bit higher than the formula predicts? Knuth's formulas predicted that an open-addressing implementation would require 2.5 probes per access, on average, if the load factor was 0.75. After a few runs, mine is reporting 2.498 probes per operation. Wow, Knuth's formula is on point!

- Run the experiment again with a load factor of, say, 0.9. My results show 5.368 when Knuth predicted 5.5!

- If your numbers are consistently not close to Knuth's predictions (after a few tests), there's probably something wrong with your put and remove implementations. Are you incrementing and decrementing `this.size` in the right spots? Are you incrementing the probes at the top of each loop iteration, and not at the bottom?

#### Part IV: Importance of Rehashing
The last experiment you ran showed that high load factors generally lead to worse performance. One question that remains is how we can keep our `HashMap` performing at a high level. If you guessed that we may need to occasionally increase the size of our underlying hashtable, you guessed right! (Or, that you've been paying attention in lecture!)

- Create a new class, called `RehashableOpenMap`, which extends `OpenMap`, so we don't have to rewrite all the methods. This version of the HashMap will *always* keep your load factor at or lower than 0.5. You'll start by providing the same two constructors for this class. They should just call the superclass' corresponding constructors.

- Write a helper method called `rehash()` that doubles the capacity of the hashtable, then it re-puts all the keys into this new table, skipping over the tombstones (you don't need those in the new hashtable). Since you're calling `OpenMap`'s put method (yes, call `super.put(..)`) to re-insert the entries into the new hash table, make sure you reset the `this.size` back to zero first!

- Override the `put()` method in the `RehashableOpenMap` so that every time **after** it inserts a new entry (ignore the case where it replaces an entry), it checks the current load factor, and if it's greater than `0.5`, it rehashes.

- That should be all you need to do! If you did everything properly, your output should match mine below!
  
  ```java
  // Just enough capacity to hold all entries..
  MapInt<String,Double> map = new RehashableOpenMap<>(6);
  map.put("David", 4.0);
  map.put("Aaron", 3.2);
  map.put("Brad", 3.9);
  System.out.println("Load factor: " + map.getLoadFactor());
  > Load factor: 0.5

  // Should cause rehash
  map.put("Adam", 3.2);
  System.out.println("Load factor: " + map.getLoadFactor());
  > Load factor: 0.3333333333333333

  map.put("Tony", 3.0);
  map.put("Jan", 2.7);
  System.out.println("Load factor: " + map.getLoadFactor());
  > Load factor: 0.5

  map.resetProbes();  // reset
  map.put("Adam", 4.0);
  System.out.println("Adam: " + map.get("Adam"));
  > Adam: 4.0

  System.out.println("Tony: " + map.get("Tony"));
  > Tony: 3.0

  System.out.println("Jan: " + map.get("Jan"));
  > Jan: 2.7

  System.out.println("Probes: " + map.getProbes() + "\n");
  > Probes: 6
  ```

Notice that, due to rehashing, this sequence only takes 8 probes compared to 16 before on a fuller Hash Map. The tradeoff between time and space is in full action. While the RehashableOpenMap performs better, its hash table will occupy a lot more space than the original Map that doesn't grow.

**WARNING:** Be careful to not try running the `Experiment` class on the `RehashableOpenMap`, because it will infinitely loop due to rehashing.

#### Optional Extension (If You Have Time)
This part is optional, but if you're curious, I challenge you to implement the "entry-chained" implementation of the HashMap. Create a new class `ChainedMap<K,V>` that similarly implements the `MapInt<K,V>` interface. The overall structure is similar, except that each array element maps onto a *list* of key-value Entries.
  - For get, put, and remove, you still need to calculate the array index just like before.
  - There is no need for tombstones. The removal method simply grabs the corresponding list after hashing, and looks for the key-value entry that matches the given key.
  - The true implementation in Java uses a singly linked list of entries, but here, for simplicity you can just use an `ArrayList<Entry<K,V>>`, or `LinkedList<Entry<K,V>>`. (How do you declare an array that points to a list of entries?)
  - Since Java version 8, if a chain gets to be 8 elements long, it will "treeify" the chain from a list to a `TreeSet<Entry<K,V>>`, which is a binary search tree. If you REALLY have time, add in the code to treeify and de-treeify back to a list if the elements shrink to less than 8.

#### Grading

```
This assignment will be graded out of 2 points, provided that:

- You were in attendance and on-time.
- Your classes are fully implemented.
```

#### Submitting Your Assignment
Follow these instructions to submit your work. You may submit as often as you'd like before the deadline. I will grade the most recent copy.

- Navigate to our course page on Canvas and click on the assignment to which you are submitting. Click on "Submit Assignment."

- Upload all the files ending in `.java` from your project folder.

- Click "Submit Assignment" again to upload it.

#### Credits

Based on a previous lab by Brad Richards.

#### Lab Attendance Policies

Attendance is required for lab. Unexcused absence = no credit even if you turned in the lab. Unexcused tardiness = half credit.
