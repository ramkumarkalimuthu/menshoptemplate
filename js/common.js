$(document).ready(function() {
$('.bestsellerslider').slick({
 infinite: true,
   slidesToShow: 4,
   slidesToScroll: 1,
   arrows: false,
    autoplay: false,
  autoplaySpeed: 500,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
	
        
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
        slidesToScroll: 1,
		
		
      }
    },
    {
      breakpoint: 479,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
		
      }
    }
   
  ]
});


$('.blogpost_image').slick({
 infinite: true,
   slidesToShow: 3,
   slidesToScroll: 3,
   arrows: false,
    autoplay: false,
  autoplaySpeed: 500,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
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
        slidesToShow: 1,
        slidesToScroll: 1,
		
		
      }
    },
   {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
		
      }
    }
   
  ]
});

$('.ourteamslider').slick({
 infinite: true,
   slidesToShow: 4,
   slidesToScroll: 3,
   arrows: false,
    autoplay:false,
  autoplaySpeed: 500,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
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
        slidesToScroll: 1,
		
		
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

 $(document).on('click',function(){
	$('.collapse').collapse('hide');
})



	
	$( window ).resize( function ( ) {    
	var ht = $( ".futured_item" ).height( ) - 110;    
	$( ".watch" ).css( "height", ht + 'px' );
} );


	$('.instagram_slider').slick({
 infinite: true,
   slidesToShow: 4,
   slidesToScroll: 3,
   arrows: false,
    autoplay:false,
  autoplaySpeed: 500,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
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
        slidesToScroll: 1,
		
		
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
	
	/********************tabviews************/

	$('a[data-toggle="tab"]').on('show.bs.tab', function(e) {
		localStorage.setItem('activeTab', $(e.target).attr('href'));
	});
	var activeTab = localStorage.getItem('activeTab');
	if(activeTab){
		$('#myTab a[href="' + activeTab + '"]').tab('show');
	}


	
	var quantitiy=0;
   $('.quantity-right-plus').click(function(e){
        
        // Stop acting like a button
        e.preventDefault();
        // Get the field name
        var quantity = parseInt($('#quantity').val());
        
        // If is not undefined
            
            $('#quantity').val(quantity + 1);

          
            // Increment
        
    });

     $('.quantity-left-minus').click(function(e){
        // Stop acting like a button
        e.preventDefault();
        // Get the field name
        var quantity = parseInt($('#quantity').val());
        
        // If is not undefined
      
            // Increment
            if(quantity>0){
            $('#quantity').val(quantity - 1);
            }
    });
	
	
	

$('.slider-for').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: true,
  asNavFor: '.slider-nav'
});


	
	$('.slider-nav').slick({
  slidesToShow: 5,
  slidesToScroll: 1,
  asNavFor: '.slider-for',
  dots: false,
  focusOnSelect: true,
  centerMode: false,
  vertical:true,
   arrows: true,
  responsive: [
    {
      breakpoint: 480,
      settings: {
       slidesToShow: 3,
  slidesToScroll: 1,
  asNavFor: '.slider-for',
  dots: false,
  focusOnSelect: true,
  centerMode: false,
  vertical:false,
   arrows: true,
        
      }
    }
       
  ]
});
	
	
	
	
	

	$(".fliter").click(function(){
    $("#leftsidebar").animate({
      width: "toggle"
    });
  });


 
  
  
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

  
  
 });