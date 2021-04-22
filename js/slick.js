$(document).ready(function() {

  $('.single-item').slick({
   slidesToShow: 1,
   slidesToScroll: 1,
   arrows: true,
autoplay: false,
  autoplaySpeed: 2000,

 });



 $('.multiple-item').slick({
 infinite: true,
   slidesToShow: 4,
   slidesToScroll: 3,
   arrows: true,

    autoplay: false,
  autoplaySpeed: 500,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
	
        
      }
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
	
      }
    },
    {
      breakpoint: 600,
      settings: {
		    arrows: false,
        slidesToShow: 1,
        slidesToScroll: 1,
		
      }
    }
   
  ]
});
 
  $('.image-item').slick({
 infinite: true,
   slidesToShow: 4,
   slidesToScroll: 3,
   arrows: true,
    autoplay: false,
  autoplaySpeed: 500,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
	
        
      }
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
	
      }
    },
   
   {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
		
		
      }
    },
    {
      breakpoint: 479,
      settings: {
		  arrows: false,
        slidesToShow: 1,
        slidesToScroll: 1,
		
      }
    }
   
  ]
});
 
 
 
  
$('.demo-0').percentcircle({
animate : true,
diameter : 100,
guage: 1,
coverBg: '#383838',
bgColor: '#ebebeb',
fillColor: '#00a99d',
percentSize: '30px',
percentWeight: 'bold'
});	

$('.demo-1').percentcircle({
animate : true,
diameter : 100,
guage: 1,
coverBg: '#383838',
bgColor: '#ebebeb',
fillColor: '#00a99d',
percentSize: '30px',
percentWeight: 'bold'
});	


$('.demo-2').percentcircle({
animate : true,
diameter : 100,
guage: 1,
coverBg: '#383838',
bgColor: '#ebebeb',
fillColor: '#00a99d',
percentSize: '30px',
percentWeight: 'bold'
});	

$('.demo-3').percentcircle({
animate : true,
diameter : 100,
guage: 1,
coverBg: '#383838',
bgColor: '#ebebeb',
fillColor: '#00a99d',
percentSize: '30px',
percentWeight: 'bold'
});	

$('.demo-4').percentcircle({
animate : true,
diameter : 100,
guage: 1,
coverBg: '#383838',
bgColor: '#ebebeb',
fillColor: '#00a99d',
percentSize: '30px',
percentWeight: 'bold'
});	

$('.demo-5').percentcircle({
animate : true,
diameter : 100,
guage: 1,
coverBg: '#383838',
bgColor: '#ebebeb',
fillColor: '#00a99d',
percentSize: '30px',
percentWeight: 'bold'
});	

/*******************************************************************************************************************************************************************************/
// This Function is using to when button click to smooth scroll to view the link page id
 var docHeight = $(document).height(),
      windowHeight = $(window).height(),
      scrollPercent;

      $(window).scroll(function() {
        scrollPercent = $(window).scrollTop() / (docHeight - windowHeight) * 100;

        $('.scroll-progress').width(scrollPercent + '%');
        });
		
		
		 $("a").on('click', function(event) {

    // Make sure this.hash has a value before overriding default behavior
    if (this.hash !== "") {
      // Prevent default anchor click behavior
      event.preventDefault();

      // Store hash
      var hash = this.hash;

      // Using jQuery's animate() method to add smooth page scroll
      // The optional number (800) specifies the number of milliseconds it takes to scroll to the specified area
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800, function(){
   
        // Add hash (#) to URL when done scrolling (default click behavior)
        window.location.hash = hash;
      });
    } // End if
  });
  /********************************************************************************************************************/
  
  
  // This Function is using for scroll effect of particular div 
  
  /*$(window).scroll(function() {
    $(".moveanim").each(function(){
      var pos = $(this).offset().top;

      var winTop = $(window).scrollTop();
        if (pos < winTop + 600) {
          $(this).addClass("move");
        }
    });
	
	$(".leftanim").each(function(){
      var pos = $(this).offset().top;

      var winTop = $(window).scrollLeft();
        if (pos < winTop + 600) {
          $(this).addClass("left");
        }
    });
	
  })*/
  
  /*******************************************************************************************************************************************************************************/
  

    // This Funcion is using for navbar toggle button click to close outside button
  $(document).on('click',function(){
	$('.collapse').collapse('hide');
})
  
  
  
  
  
  // This  function is using for smooth scroll on mousewheel move of webpage
$(function(){
	
	var $window = $(window);		//Window object
	
	var scrollTime =1.5 ;			//Scroll time
	var scrollDistance = 200;		//Distance. Use smaller value for shorter scroll and greater value for longer scroll
		
	$window.on("mousewheel DOMMouseScroll", function(event){
		
		event.preventDefault();	
										
		var delta = event.originalEvent.wheelDelta/120 || -event.originalEvent.detail/3;
		var scrollTop = $window.scrollTop();
		var finalScroll = scrollTop - parseInt(delta*scrollDistance);
			
		TweenMax.to($window, scrollTime, {
			scrollTo : { y: finalScroll, autoKill:true },
				ease: Power1.easeOut,	//For more easing functions see 
				autoKill: true,
				overwrite: 5							
			});
					
	});
	
});



   $("#nav-item").click(function(){
        $("#top-search").slideToggle("slow");
    });
 $("#search-submit").click(function(){
        $("#toggle-search").slideToggle("slow");
    });
  
  particlesJS("particles-js", {
  "particles": {
    "number": {
      "value": 80,
      "density": {
        "enable": true,
        "value_area": 700
      }
    },
    "color": {
      "value": "#ffffff"
    },
    "shape": {
      "type": "circle",
      "stroke": {
        "width": 0,
        "color": "#000000"
      },
      "polygon": {
        "nb_sides": 5
      },
    },
    "opacity": {
      "value": 0.5,
      "random": false,
      "anim": {
        "enable": false,
        "speed": 1,
        "opacity_min": 0.1,
        "sync": false
      }
    },
    "size": {
      "value": 3,
      "random": true,
      "anim": {
        "enable": false,
        "speed": 40,
        "size_min": 0.1,
        "sync": false
      }
    },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#ffffff",
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 6,
      "direction": "none",
      "random": false,
      "straight": false,
      "out_mode": "out",
      "bounce": false,
      "attract": {
        "enable": false,
        "rotateX": 600,
        "rotateY": 1200
      }
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab"
      },
      "onclick": {
        "enable": true,
        "mode": "push"
      },
      "resize": true
    },
    "modes": {
      "grab": {
        "distance": 140,
        "line_linked": {
          "opacity": 1
        }
      },
      "bubble": {
        "distance": 400,
        "size": 40,
        "duration": 2,
        "opacity": 8,
        "speed": 3
      },
      "repulse": {
        "distance": 200,
        "duration": 0.4
      },
      "push": {
        "particles_nb": 4
      },
      "remove": {
        "particles_nb": 2
      }
    }
  },
  "retina_detect": true
});
   
});