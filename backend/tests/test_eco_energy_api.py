"""
Backend API tests for Eco Energy System
Tests eligibility endpoint and other API functionality
"""
import pytest
import requests
import os
import uuid

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://eco-energy-preview.preview.emergentagent.com')

class TestHealthAndRoot:
    """Test basic API health and root endpoints"""
    
    def test_api_root(self):
        """Test API root endpoint returns correct message"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        assert data["message"] == "Eco Energy System API"
        print(f"✅ API root endpoint working: {data}")


class TestEligibilityAPI:
    """Test eligibility endpoint functionality"""
    
    def test_eligibility_eligible_user(self):
        """Test eligibility for a user who should be eligible (low income, province)"""
        unique_email = f"test_eligible_{uuid.uuid4().hex[:8]}@test.com"
        payload = {
            "housing_type": "maison",
            "ownership_status": "proprietaire",
            "construction_year": 1990,
            "surface": 120,
            "postal_code": "69001",
            "heating_type": "electricite",
            "zone": "province",
            "annual_income": 15000,
            "occupants": 2,
            "first_name": "TEST_Jean",
            "last_name": "TEST_Dupont",
            "email": unique_email,
            "phone": "0612345678"
        }
        
        response = requests.post(f"{BASE_URL}/api/eligibility", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "is_eligible" in data
        assert data["is_eligible"] == True  # Low income should be eligible
        assert "id" in data
        assert data["email"] == unique_email
        print(f"✅ Eligible user test passed: is_eligible={data['is_eligible']}")
    
    def test_eligibility_non_eligible_high_income(self):
        """Test eligibility for a user with high income (should not be eligible)"""
        unique_email = f"test_high_income_{uuid.uuid4().hex[:8]}@test.com"
        payload = {
            "housing_type": "maison",
            "ownership_status": "proprietaire",
            "construction_year": 1990,
            "surface": 120,
            "postal_code": "69001",
            "heating_type": "gaz",
            "zone": "province",
            "annual_income": 50000,  # High income
            "occupants": 1,
            "first_name": "TEST_Marie",
            "last_name": "TEST_Martin",
            "email": unique_email,
            "phone": "0698765432"
        }
        
        response = requests.post(f"{BASE_URL}/api/eligibility", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "is_eligible" in data
        assert data["is_eligible"] == False  # High income should not be eligible
        print(f"✅ Non-eligible (high income) test passed: is_eligible={data['is_eligible']}")
    
    def test_eligibility_ile_de_france(self):
        """Test eligibility for Île-de-France zone (higher thresholds)"""
        unique_email = f"test_idf_{uuid.uuid4().hex[:8]}@test.com"
        payload = {
            "housing_type": "maison",
            "ownership_status": "proprietaire",
            "construction_year": 2000,
            "surface": 100,
            "postal_code": "75001",  # Paris
            "heating_type": "electricite",
            "zone": "ile_de_france",
            "annual_income": 20000,  # Would be eligible in IDF but not in province
            "occupants": 1,
            "first_name": "TEST_Pierre",
            "last_name": "TEST_Durand",
            "email": unique_email,
            "phone": "0611223344"
        }
        
        response = requests.post(f"{BASE_URL}/api/eligibility", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "is_eligible" in data
        # IDF threshold for 1 person is 22460€, so 20000€ should be eligible
        assert data["is_eligible"] == True
        print(f"✅ Île-de-France eligibility test passed: is_eligible={data['is_eligible']}")
    
    def test_eligibility_new_construction(self):
        """Test eligibility for new construction (less than 2 years old - should not be eligible)"""
        unique_email = f"test_new_construction_{uuid.uuid4().hex[:8]}@test.com"
        payload = {
            "housing_type": "maison",
            "ownership_status": "proprietaire",
            "construction_year": 2025,  # Very recent construction
            "surface": 150,
            "postal_code": "33000",
            "heating_type": "pompe_chaleur",
            "zone": "province",
            "annual_income": 10000,  # Low income but new construction
            "occupants": 3,
            "first_name": "TEST_Sophie",
            "last_name": "TEST_Bernard",
            "email": unique_email,
            "phone": "0655443322"
        }
        
        response = requests.post(f"{BASE_URL}/api/eligibility", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "is_eligible" in data
        # New construction should not be eligible
        assert data["is_eligible"] == False
        print(f"✅ New construction test passed: is_eligible={data['is_eligible']}")
    
    def test_eligibility_without_construction_year(self):
        """Test eligibility without construction year (optional field)"""
        unique_email = f"test_no_year_{uuid.uuid4().hex[:8]}@test.com"
        payload = {
            "housing_type": "maison",
            "ownership_status": "locataire",
            "construction_year": None,  # Optional field
            "surface": 80,
            "postal_code": "13001",
            "heating_type": "fioul",
            "zone": "province",
            "annual_income": 12000,
            "occupants": 1,
            "first_name": "TEST_Luc",
            "last_name": "TEST_Petit",
            "email": unique_email,
            "phone": "0644556677"
        }
        
        response = requests.post(f"{BASE_URL}/api/eligibility", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "is_eligible" in data
        # Without construction year, should still process eligibility based on income
        print(f"✅ No construction year test passed: is_eligible={data['is_eligible']}")
    
    def test_eligibility_large_family(self):
        """Test eligibility for large family (more than 5 occupants)"""
        unique_email = f"test_large_family_{uuid.uuid4().hex[:8]}@test.com"
        payload = {
            "housing_type": "maison",
            "ownership_status": "proprietaire",
            "construction_year": 1985,
            "surface": 200,
            "postal_code": "31000",
            "heating_type": "gaz",
            "zone": "province",
            "annual_income": 45000,  # Higher income but large family
            "occupants": 7,  # Large family
            "first_name": "TEST_François",
            "last_name": "TEST_Moreau",
            "email": unique_email,
            "phone": "0677889900"
        }
        
        response = requests.post(f"{BASE_URL}/api/eligibility", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "is_eligible" in data
        # Large family has higher threshold: 38810 + (7-5)*4770 = 48350€
        # So 45000€ should be eligible
        assert data["is_eligible"] == True
        print(f"✅ Large family test passed: is_eligible={data['is_eligible']}")
    
    def test_eligibility_get_all_requests(self):
        """Test GET endpoint to retrieve all eligibility requests"""
        response = requests.get(f"{BASE_URL}/api/eligibility")
        assert response.status_code == 200
        
        data = response.json()
        assert isinstance(data, list)
        print(f"✅ GET eligibility requests passed: {len(data)} requests found")
    
    def test_eligibility_invalid_email(self):
        """Test eligibility with invalid email format"""
        payload = {
            "housing_type": "maison",
            "ownership_status": "proprietaire",
            "construction_year": 1990,
            "surface": 120,
            "postal_code": "69001",
            "heating_type": "electricite",
            "zone": "province",
            "annual_income": 15000,
            "occupants": 2,
            "first_name": "TEST_Invalid",
            "last_name": "TEST_Email",
            "email": "invalid-email",  # Invalid email format
            "phone": "0612345678"
        }
        
        response = requests.post(f"{BASE_URL}/api/eligibility", json=payload)
        # Should return 422 for validation error
        assert response.status_code == 422
        print(f"✅ Invalid email validation test passed: status={response.status_code}")


class TestStatusAPI:
    """Test status endpoint functionality"""
    
    def test_create_status_check(self):
        """Test creating a status check"""
        payload = {
            "client_name": "TEST_StatusClient"
        }
        
        response = requests.post(f"{BASE_URL}/api/status", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "id" in data
        assert "client_name" in data
        assert data["client_name"] == "TEST_StatusClient"
        assert "timestamp" in data
        print(f"✅ Create status check passed: id={data['id']}")
    
    def test_get_status_checks(self):
        """Test retrieving all status checks"""
        response = requests.get(f"{BASE_URL}/api/status")
        assert response.status_code == 200
        
        data = response.json()
        assert isinstance(data, list)
        print(f"✅ GET status checks passed: {len(data)} checks found")


class TestContactAPI:
    """Test contact endpoint functionality"""
    
    def test_create_contact_request(self):
        """Test creating a contact request"""
        unique_email = f"test_contact_{uuid.uuid4().hex[:8]}@test.com"
        payload = {
            "name": "TEST_ContactUser",
            "email": unique_email,
            "phone": "0612345678",
            "message": "Test message for contact form"
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "id" in data
        assert "name" in data
        assert data["name"] == "TEST_ContactUser"
        assert data["email"] == unique_email
        print(f"✅ Create contact request passed: id={data['id']}")
    
    def test_get_contact_requests(self):
        """Test retrieving all contact requests"""
        response = requests.get(f"{BASE_URL}/api/contact")
        assert response.status_code == 200
        
        data = response.json()
        assert isinstance(data, list)
        print(f"✅ GET contact requests passed: {len(data)} requests found")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
