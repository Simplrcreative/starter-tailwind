        <section class="py-12 xl:py-28 bg-black">
            <div class="container px-10 mx-auto">
                <footer class="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
                    <!-- Logo -->
                    <div class="mb-6 md:mb-0">
                        <a href="#" class="text-white text-xl font-bold">Logo</a>
                    </div>
                    <!-- Footer Navigation -->
                    <nav class="mb-6 md:mb-0">
                        <ul class="flex flex-col md:flex-row gap-4 text-gray-400 text-sm">
                            <li><a href="/disclaimer" class="hover:text-white">Disclaimer</a></li>
                            <li><a href="/privacy-policy" class="hover:text-white">Privacy Policy</a></li>
                            <li><a href="/terms" class="hover:text-white">Terms of Service</a></li>
                            <li>&copy; <?php echo date('Y'); ?> Your Company</li>
                        </ul>
                    </nav>
                    <!-- Contact Details -->
                    <div class="text-gray-400 text-sm">
                        <p>Email: <a href="mailto:info@example.com" class="hover:text-white">info@example.com</a></p>
                        <p>Phone: <a href="tel:+1234567890" class="hover:text-white">+1 (234) 567-890</a></p>
                        <p>123 Main St, City, Country</p>
                    </div>
                </footer>
            </div>
        </section>
        </main>
        <!-- END MAIN -->
    </div>
    <!-- END WRAPPER -->

    <script src="js/all.js"></script>
    <script src="js/main.js" type="module"></script> 
     
    <?php if (function_exists('wp_footer')) { wp_footer(); } ?>
    
</body>
 
</html>