// The library's 95 books, saved from the Sustainabilitist Library Tumblr in
// November 2026, before that blog was deleted. data/posts.json holds each
// post's caption, tags, link and image (in img/), in the order Tumblr showed
// them, newest first. The page no longer calls Tumblr at all.
$.getJSON('data/posts.json', function(data) {

  var template = $('#bookTemplate').html();
  $('#books').html(Mustache.to_html(template, data));

  $('.book h1').addClass('bookTitle');
  $('.book h2').addClass('bookAuthor');

  var listy = new List('library-search', {
    valueNames: [ 'tags', 'bookTitle', 'bookAuthor', 'caption' ]
  });

});
