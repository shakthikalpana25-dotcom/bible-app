import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";



actor {
  // Type Definitions
  public type Bookmark = {
    book : Text;
    chapter : Nat;
    verse : Nat;
    text : Text;
  };

  public type Note = {
    book : Text;
    chapter : Nat;
    verse : Nat;
    noteText : Text;
  };

  public type Highlight = {
    book : Text;
    chapter : Nat;
    verse : Nat;
    color : Text;
  };

  public type HistoryEntry = {
    book : Text;
    chapter : Nat;
    timestamp : Time.Time;
  };

  public type UserProfile = {
    name : Text;
  };

  module HistoryEntry {
    public func compareByTimestamp(a : HistoryEntry, b : HistoryEntry) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  // State
  let bookmarksStorage = Map.empty<Principal, List.List<Bookmark>>();
  let notesStorage = Map.empty<Principal, List.List<Note>>();
  let highlightsStorage = Map.empty<Principal, List.List<Highlight>>();
  let historyStorage = Map.empty<Principal, List.List<HistoryEntry>>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Authorization state (provided by P0M0)
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Bookmark Functions
  public query ({ caller }) func getBookmarks() : async [Bookmark] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access bookmarks");
    };
    switch (bookmarksStorage.get(caller)) {
      case (null) { [] };
      case (?bookmarks) { bookmarks.toArray() };
    };
  };

  public shared ({ caller }) func addBookmark(book : Text, chapter : Nat, verse : Nat, text : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can add bookmarks");
    };

    let bookmark : Bookmark = { book; chapter; verse; text };
    let existingBookmarks = switch (bookmarksStorage.get(caller)) {
      case (null) { List.empty<Bookmark>() };
      case (?bookmarks) { bookmarks };
    };

    existingBookmarks.add(bookmark);
    bookmarksStorage.add(caller, existingBookmarks);
  };

  public shared ({ caller }) func deleteBookmark(book : Text, chapter : Nat, verse : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can delete bookmarks");
    };

    switch (bookmarksStorage.get(caller)) {
      case (null) { Runtime.trap("No bookmarks found for user"); };
      case (?bookmarks) {
        let filteredBookmarks = bookmarks.filter(
          func(b) {
            not (b.book == book and b.chapter == chapter and b.verse == verse);
          }
        );
        bookmarksStorage.add(caller, filteredBookmarks);
      };
    };
  };

  // Note Functions
  public query ({ caller }) func getNotes() : async [Note] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access notes");
    };
    switch (notesStorage.get(caller)) {
      case (null) { [] };
      case (?notes) { notes.toArray() };
    };
  };

  public shared ({ caller }) func saveNote(book : Text, chapter : Nat, verse : Nat, noteText : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save notes");
    };

    let note : Note = { book; chapter; verse; noteText };
    let existingNotes = switch (notesStorage.get(caller)) {
      case (null) { List.empty<Note>() };
      case (?notes) { notes };
    };

    // Remove existing note for same verse if any
    let filteredNotes = existingNotes.filter(
      func(n) {
        not (n.book == book and n.chapter == chapter and n.verse == verse);
      }
    );

    filteredNotes.add(note);
    notesStorage.add(caller, filteredNotes);
  };

  public shared ({ caller }) func updateNote(book : Text, chapter : Nat, verse : Nat, noteText : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can update notes");
    };

    switch (notesStorage.get(caller)) {
      case (null) { Runtime.trap("No notes found for user"); };
      case (?notes) {
        let filteredNotes = notes.filter(
          func(n) {
            not (n.book == book and n.chapter == chapter and n.verse == verse);
          }
        );
        let updatedNote : Note = { book; chapter; verse; noteText };
        filteredNotes.add(updatedNote);
        notesStorage.add(caller, filteredNotes);
      };
    };
  };

  public shared ({ caller }) func deleteNote(book : Text, chapter : Nat, verse : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can delete notes");
    };

    switch (notesStorage.get(caller)) {
      case (null) { Runtime.trap("No notes found for user"); };
      case (?notes) {
        let filteredNotes = notes.filter(
          func(n) {
            not (n.book == book and n.chapter == chapter and n.verse == verse);
          }
        );
        notesStorage.add(caller, filteredNotes);
      };
    };
  };

  // Highlight Functions
  public query ({ caller }) func getHighlights() : async [Highlight] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access highlights");
    };
    switch (highlightsStorage.get(caller)) {
      case (null) { [] };
      case (?highlights) { highlights.toArray() };
    };
  };

  public shared ({ caller }) func addHighlight(book : Text, chapter : Nat, verse : Nat, color : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can add highlights");
    };

    let highlight : Highlight = { book; chapter; verse; color };
    let existingHighlights = switch (highlightsStorage.get(caller)) {
      case (null) { List.empty<Highlight>() };
      case (?highlights) { highlights };
    };

    // Remove existing highlight for same verse if any
    let filteredHighlights = existingHighlights.filter(
      func(h) {
        not (h.book == book and h.chapter == chapter and h.verse == verse);
      }
    );

    filteredHighlights.add(highlight);
    highlightsStorage.add(caller, filteredHighlights);
  };

  public shared ({ caller }) func deleteHighlight(book : Text, chapter : Nat, verse : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can delete highlights");
    };

    switch (highlightsStorage.get(caller)) {
      case (null) { Runtime.trap("No highlights found for user"); };
      case (?highlights) {
        let filteredHighlights = highlights.filter(
          func(h) {
            not (h.book == book and h.chapter == chapter and h.verse == verse);
          }
        );
        highlightsStorage.add(caller, filteredHighlights);
      };
    };
  };

  // Reading History Functions
  public shared ({ caller }) func addHistoryEntry(book : Text, chapter : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can add history entries");
    };

    let entry : HistoryEntry = { book; chapter; timestamp = Time.now() };
    let existingHistory = switch (historyStorage.get(caller)) {
      case (null) { List.empty<HistoryEntry>() };
      case (?history) { history };
    };

    existingHistory.add(entry);
    historyStorage.add(caller, existingHistory);
  };

  public query ({ caller }) func getRecentHistory() : async [HistoryEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access history");
    };

    switch (historyStorage.get(caller)) {
      case (null) { [] };
      case (?history) {
        let sortedHistory = history.toArray().sort(HistoryEntry.compareByTimestamp);
        if (sortedHistory.size() <= 20) {
          sortedHistory;
        } else {
          Array.tabulate(20, func(i) { sortedHistory[i] });
        };
      };
    };
  };
};
