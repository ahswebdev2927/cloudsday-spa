/* global jQuery:false */
/* global JACQUELINE_STORAGE:false */


// Theme-specific first load actions
//==============================================
function jacqueline_theme_ready_actions() {
	"use strict";
	// Put here your init code with theme-specific actions
	// It will be called before core actions
}


// Theme-specific scroll actions
//==============================================
function jacqueline_theme_scroll_actions() {
	"use strict";
	// Put here your theme-specific code with scroll actions
	// It will be called when page is scrolled (before core actions)
}


// Theme-specific resize actions
//==============================================
function jacqueline_theme_resize_actions() {
	"use strict";
	// Put here your theme-specific code with resize actions
	// It will be called when window is resized (before core actions)
}


// Theme-specific shortcodes init
//=====================================================
function jacqueline_theme_sc_init(cont) {
	"use strict";
	// Put here your theme-specific code to init shortcodes
	// It will be called before core init shortcodes
	// @param cont - jQuery-container with shortcodes (init only inside this container)
}


// Theme-specific post-formats init
//=====================================================
function jacqueline_theme_init_post_formats() {
	"use strict";
	// Put here your theme-specific code to init post-formats
	// It will be called before core init post_formats when page is loaded or after 'Load more' or 'Infinite scroll' actions
}


// Theme-specific GoogleMap styles
//=====================================================
function jacqueline_theme_googlemap_styles($styles) {
	"use strict";
	// Put here your theme-specific code to add GoogleMap styles
	// It will be called before GoogleMap init when page is loaded
	$styles['greyscale'] = [{"featureType":"water","elementType":"geometry","stylers":[{"color":"#e9e9e9"},{"lightness":17}]},{"featureType":"landscape","elementType":"geometry","stylers":[{"color":"#f5f5f5"},{"lightness":20}]},{"featureType":"road.highway","elementType":"geometry.fill","stylers":[{"color":"#ffffff"},{"lightness":17}]},{"featureType":"road.highway","elementType":"geometry.stroke","stylers":[{"color":"#ffffff"},{"lightness":29},{"weight":0.2}]},{"featureType":"road.arterial","elementType":"geometry","stylers":[{"color":"#ffffff"},{"lightness":18}]},{"featureType":"road.local","elementType":"geometry","stylers":[{"color":"#ffffff"},{"lightness":16}]},{"featureType":"poi","elementType":"geometry","stylers":[{"color":"#f5f5f5"},{"lightness":21}]},{"featureType":"poi.park","elementType":"geometry","stylers":[{"color":"#dedede"},{"lightness":21}]},{"elementType":"labels.text.stroke","stylers":[{"visibility":"on"},{"color":"#ffffff"},{"lightness":16}]},{"elementType":"labels.text.fill","stylers":[{"saturation":36},{"color":"#333333"},{"lightness":40}]},{"elementType":"labels.icon","stylers":[{"visibility":"off"}]},{"featureType":"transit","elementType":"geometry","stylers":[{"color":"#f2f2f2"},{"lightness":19}]},{"featureType":"administrative","elementType":"geometry.fill","stylers":[{"color":"#fefefe"},{"lightness":20}]},{"featureType":"administrative","elementType":"geometry.stroke","stylers":[{"color":"#fefefe"},{"lightness":17},{"weight":1.2}]}];
	return $styles;
}


/* --- Mobile Navigation Overhaul Enhancements --- */
jQuery(document).ready(function() {
    // Toggle ARIA and Scroll Lock when the hamburger button is clicked
    jQuery('.header_mobile .menu_button').on('click', function() {
        // core.init.js toggles the class immediately before or after this, so we use setTimeout to ensure we read the final state
        setTimeout(function() {
            var isOpen = jQuery('.header_mobile .side_wrap').hasClass('open');
            jQuery('.header_mobile .menu_button').attr('aria-expanded', isOpen);
            if (isOpen) {
                jQuery('body').addClass('mobile-menu-open');
            } else {
                jQuery('body').removeClass('mobile-menu-open');
            }
        }, 50);
    });

    // Auto-close menu and remove scroll lock when a navigation link is clicked
    jQuery('.header_mobile .side_wrap .menu_main_nav > li > a').on('click', function() {
        jQuery('.header_mobile .side_wrap').removeClass('open');
        jQuery('.header_mobile .menu_button').attr('aria-expanded', 'false');
        jQuery('body').removeClass('mobile-menu-open');
    });

    // Handle close button and mask clicks for scroll lock and ARIA
    jQuery('.header_mobile .mask, .header_mobile .side_wrap .close').on('click', function() {
        jQuery('.header_mobile .menu_button').attr('aria-expanded', 'false');
        jQuery('body').removeClass('mobile-menu-open');
    });
});

