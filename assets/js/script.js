        // Add click event to toggle dropdown
        document.querySelector('.dropdown-btn').addEventListener('click', function() {
            this.closest('.dropdown').classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.dropdown')) {
                document.querySelectorAll('.dropdown').forEach(function(dropdown) {
                    dropdown.classList.remove('active');
                });
            }
        });

        // Add click events to dropdown items to open popup
        document.querySelectorAll('.dropdown-item').forEach(function(item) {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const categoryName = this.querySelector('span').textContent;
                openCategoryPopup(categoryName);
            });
        });

        // Function to open category popup
        function openCategoryPopup(categoryName) {
            const popup = document.getElementById('categoryPopup');
            const popupTitle = document.getElementById('popupTitle');
            
            popupTitle.textContent = categoryName + ' Courses';
            popup.style.display = 'flex';
            
            // Close dropdown
            document.querySelector('.dropdown').classList.remove('active');
        }

        // Function to close category popup
        function closeCategoryPopup() {
            document.getElementById('categoryPopup').style.display = 'none';
        }

        // Function to switch tabs
        function switchTab(tabName) {
            // Remove active class from all tabs
            document.querySelectorAll('.tab-btn').forEach(function(tab) {
                tab.classList.remove('active');
            });
            
            // Add active class to clicked tab
            event.target.classList.add('active');
        }

        // Close popup when clicking outside
        document.getElementById('categoryPopup').addEventListener('click', function(e) {
            if (e.target === this) {
                closeCategoryPopup();
            }
        });

       


