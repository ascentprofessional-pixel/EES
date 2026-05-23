#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Eco Energy System
Tests all endpoints, eligibility logic, and data validation
"""

import requests
import sys
import json
from datetime import datetime
from typing import Dict, Any, List

class EcoEnergyAPITester:
    def __init__(self, base_url="https://eco-energy-preview.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []
        self.passed_tests = []

    def log_result(self, test_name: str, success: bool, details: str = ""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            self.passed_tests.append(test_name)
            print(f"✅ {test_name} - PASSED")
        else:
            self.failed_tests.append({"test": test_name, "details": details})
            print(f"❌ {test_name} - FAILED: {details}")

    def test_api_root(self) -> bool:
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.api_url}/", timeout=10)
            success = response.status_code == 200 and "Eco Energy System API" in response.text
            details = f"Status: {response.status_code}, Response: {response.text[:100]}"
            self.log_result("API Root Endpoint", success, details if not success else "")
            return success
        except Exception as e:
            self.log_result("API Root Endpoint", False, str(e))
            return False

    def test_eligibility_creation(self) -> Dict[str, Any]:
        """Test eligibility request creation with valid data"""
        test_data = {
            "housing_type": "maison",
            "ownership_status": "proprietaire", 
            "construction_year": 2010,
            "surface": 120,
            "zone": "province",
            "annual_income": 20000,
            "occupants": 3,
            "first_name": "Jean",
            "last_name": "Dupont",
            "email": "jean.dupont@test.com",
            "phone": "0612345678",
            "postal_code": "75001"
        }
        
        try:
            response = requests.post(f"{self.api_url}/eligibility", json=test_data, timeout=10)
            success = response.status_code == 200
            
            if success:
                result = response.json()
                # Verify eligibility calculation (should be eligible with these parameters)
                expected_eligible = True  # 20000€ for 3 people in province should be eligible
                actual_eligible = result.get('is_eligible', False)
                
                if actual_eligible == expected_eligible:
                    self.log_result("Eligibility Creation (Valid Data)", True)
                    return result
                else:
                    self.log_result("Eligibility Creation (Valid Data)", False, 
                                  f"Expected eligible: {expected_eligible}, got: {actual_eligible}")
                    return {}
            else:
                self.log_result("Eligibility Creation (Valid Data)", False, 
                              f"Status: {response.status_code}, Response: {response.text}")
                return {}
                
        except Exception as e:
            self.log_result("Eligibility Creation (Valid Data)", False, str(e))
            return {}

    def test_eligibility_calculation_logic(self):
        """Test various eligibility scenarios"""
        test_cases = [
            {
                "name": "Eligible - Province Low Income",
                "data": {
                    "housing_type": "maison",
                    "ownership_status": "proprietaire",
                    "construction_year": 2015,
                    "surface": 100,
                    "zone": "province",
                    "annual_income": 15000,
                    "occupants": 2,
                    "first_name": "Marie",
                    "last_name": "Martin",
                    "email": "marie.martin@test.com",
                    "phone": "0623456789",
                    "postal_code": "69001"
                },
                "expected_eligible": True
            },
            {
                "name": "Not Eligible - High Income",
                "data": {
                    "housing_type": "appartement",
                    "ownership_status": "locataire",
                    "construction_year": 2018,
                    "surface": 80,
                    "zone": "province",
                    "annual_income": 50000,
                    "occupants": 2,
                    "first_name": "Pierre",
                    "last_name": "Durand",
                    "email": "pierre.durand@test.com",
                    "phone": "0634567890",
                    "postal_code": "13001"
                },
                "expected_eligible": False
            },
            {
                "name": "Eligible - IDF Zone",
                "data": {
                    "housing_type": "appartement",
                    "ownership_status": "proprietaire",
                    "construction_year": 2012,
                    "surface": 90,
                    "zone": "ile_de_france",
                    "annual_income": 30000,
                    "occupants": 3,
                    "first_name": "Sophie",
                    "last_name": "Bernard",
                    "email": "sophie.bernard@test.com",
                    "phone": "0145678901",
                    "postal_code": "75015"
                },
                "expected_eligible": True
            }
        ]
        
        for case in test_cases:
            try:
                response = requests.post(f"{self.api_url}/eligibility", json=case["data"], timeout=10)
                if response.status_code == 200:
                    result = response.json()
                    actual_eligible = result.get('is_eligible', False)
                    success = actual_eligible == case["expected_eligible"]
                    details = f"Expected: {case['expected_eligible']}, Got: {actual_eligible}"
                    self.log_result(f"Eligibility Logic - {case['name']}", success, details if not success else "")
                else:
                    self.log_result(f"Eligibility Logic - {case['name']}", False, 
                                  f"HTTP {response.status_code}: {response.text}")
            except Exception as e:
                self.log_result(f"Eligibility Logic - {case['name']}", False, str(e))

    def test_eligibility_validation(self):
        """Test data validation for eligibility endpoint"""
        invalid_cases = [
            {
                "name": "Missing Required Fields",
                "data": {"housing_type": "maison"},
                "expected_status": [400, 422]
            },
            {
                "name": "Invalid Email Format",
                "data": {
                    "housing_type": "maison",
                    "ownership_status": "proprietaire",
                    "surface": 100,
                    "zone": "province",
                    "annual_income": 20000,
                    "occupants": 2,
                    "first_name": "Test",
                    "last_name": "User",
                    "email": "invalid-email",
                    "phone": "0612345678",
                    "postal_code": "75001"
                },
                "expected_status": [400, 422]
            }
        ]
        
        for case in invalid_cases:
            try:
                response = requests.post(f"{self.api_url}/eligibility", json=case["data"], timeout=10)
                success = response.status_code in case["expected_status"]
                details = f"Expected status in {case['expected_status']}, got {response.status_code}"
                self.log_result(f"Validation - {case['name']}", success, details if not success else "")
            except Exception as e:
                self.log_result(f"Validation - {case['name']}", False, str(e))

    def test_eligibility_retrieval(self):
        """Test GET eligibility endpoint"""
        try:
            response = requests.get(f"{self.api_url}/eligibility", timeout=10)
            success = response.status_code == 200
            
            if success:
                data = response.json()
                success = isinstance(data, list)
                details = f"Response type: {type(data)}"
            else:
                details = f"Status: {response.status_code}, Response: {response.text}"
                
            self.log_result("Eligibility Retrieval", success, details if not success else "")
            return success
        except Exception as e:
            self.log_result("Eligibility Retrieval", False, str(e))
            return False

    def test_contact_endpoints(self):
        """Test contact request endpoints"""
        # Test POST contact
        contact_data = {
            "name": "Test Contact",
            "email": "test.contact@example.com",
            "phone": "0612345678",
            "message": "Test message for contact form"
        }
        
        try:
            response = requests.post(f"{self.api_url}/contact", json=contact_data, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if not success:
                details += f", Response: {response.text}"
            self.log_result("Contact Creation", success, details if not success else "")
        except Exception as e:
            self.log_result("Contact Creation", False, str(e))
        
        # Test GET contact
        try:
            response = requests.get(f"{self.api_url}/contact", timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = isinstance(data, list)
            self.log_result("Contact Retrieval", success, f"Response type: {type(data) if 'data' in locals() else 'Unknown'}" if not success else "")
        except Exception as e:
            self.log_result("Contact Retrieval", False, str(e))

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test POST status
        status_data = {
            "client_name": "Test Client"
        }
        
        try:
            response = requests.post(f"{self.api_url}/status", json=status_data, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if not success:
                details += f", Response: {response.text}"
            self.log_result("Status Creation", success, details if not success else "")
        except Exception as e:
            self.log_result("Status Creation", False, str(e))
        
        # Test GET status
        try:
            response = requests.get(f"{self.api_url}/status", timeout=10)
            success = response.status_code == 200
            if success:
                data = response.json()
                success = isinstance(data, list)
            self.log_result("Status Retrieval", success, f"Response type: {type(data) if 'data' in locals() else 'Unknown'}" if not success else "")
        except Exception as e:
            self.log_result("Status Retrieval", False, str(e))

    def run_all_tests(self):
        """Run comprehensive test suite"""
        print("🚀 Starting Eco Energy System API Tests...")
        print(f"Testing against: {self.base_url}")
        print("=" * 60)
        
        # Basic connectivity
        if not self.test_api_root():
            print("❌ API is not accessible. Stopping tests.")
            return False
        
        # Core functionality tests
        self.test_eligibility_creation()
        self.test_eligibility_calculation_logic()
        self.test_eligibility_validation()
        self.test_eligibility_retrieval()
        self.test_contact_endpoints()
        self.test_status_endpoints()
        
        # Summary
        print("\n" + "=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        print(f"✅ Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.failed_tests:
            print(f"\n❌ Failed Tests ({len(self.failed_tests)}):")
            for failure in self.failed_tests:
                print(f"  • {failure['test']}: {failure['details']}")
        
        if self.passed_tests:
            print(f"\n✅ Passed Tests ({len(self.passed_tests)}):")
            for test in self.passed_tests:
                print(f"  • {test}")
        
        return self.tests_passed == self.tests_run

def main():
    """Main test execution"""
    tester = EcoEnergyAPITester()
    success = tester.run_all_tests()
    
    # Return appropriate exit code
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())