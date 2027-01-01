
window.onload = function() {
  // Build a system
  let options = {
  "swaggerDoc": {
    "openapi": "3.0.0",
    "paths": {
      "/audit-logs": {
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`, plus audit filters `resource`, `action`, `actorId`, `resourceId`. Omit `page` and `limit` to return every match without `meta`. `search` matches summary, resource, action, source, and platform. List is not cached.",
          "operationId": "AuditLogController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across summary, resource, action, source, and platform.",
              "schema": {
                "example": "brand",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "createdAt",
                "type": "string",
                "enum": [
                  "createdAt",
                  "updatedAt",
                  "action",
                  "resource",
                  "isActive"
                ]
              }
            },
            {
              "name": "resource",
              "required": false,
              "in": "query",
              "schema": {
                "example": "brands",
                "type": "string"
              }
            },
            {
              "name": "action",
              "required": false,
              "in": "query",
              "schema": {
                "example": "UPDATE",
                "type": "string",
                "enum": [
                  "CREATE",
                  "UPDATE",
                  "DELETE",
                  "STATUS"
                ]
              }
            },
            {
              "name": "actorId",
              "required": false,
              "in": "query",
              "schema": {
                "format": "uuid",
                "type": "string"
              }
            },
            {
              "name": "resourceId",
              "required": false,
              "in": "query",
              "schema": {
                "format": "uuid",
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Audit logs fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/AuditLogResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List audit logs",
          "tags": [
            "Audit Logs"
          ]
        }
      },
      "/audit-logs/{id}": {
        "get": {
          "operationId": "AuditLogController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Audit log fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AuditLogResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get an audit log by id",
          "tags": [
            "Audit Logs"
          ]
        }
      },
      "/": {
        "get": {
          "operationId": "HealthController_check",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "Service is healthy",
              "content": {
                "application/json": {
                  "schema": {
                    "example": {
                      "statusCode": 200,
                      "status": true,
                      "message": "Database connected successfully.",
                      "data": {
                        "databaseConnected": true
                      }
                    }
                  }
                }
              }
            }
          },
          "summary": "Health check",
          "tags": [
            "Health"
          ]
        }
      },
      "/users": {
        "post": {
          "description": "Multipart form. `password` and `mpin` are optional. Send the credentials the client login uses. `profileImage` is an optional PNG, JPEG, or JPG file up to 2 MB. JSON is accepted when no image is uploaded. Responses never include password or mpin.",
          "operationId": "UserController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "name",
                    "contactNo"
                  ],
                  "properties": {
                    "name": {
                      "type": "string",
                      "example": "Platform Admin"
                    },
                    "contactNo": {
                      "type": "string",
                      "example": "9876543210"
                    },
                    "email": {
                      "type": "string",
                      "nullable": true,
                      "example": "admin@example.com"
                    },
                    "roleId": {
                      "type": "string",
                      "format": "uuid",
                      "nullable": true,
                      "example": "11111111-1111-1111-1111-111111111111"
                    },
                    "locationPincode": {
                      "type": "string",
                      "nullable": true,
                      "example": "400001"
                    },
                    "gstNo": {
                      "type": "string",
                      "nullable": true,
                      "example": "27AAPFU0939F1ZV"
                    },
                    "gstBusinessName": {
                      "type": "string",
                      "nullable": true,
                      "example": "Jumbo Steel Traders"
                    },
                    "gstRegisteredAddress": {
                      "type": "string",
                      "nullable": true,
                      "example": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093"
                    },
                    "password": {
                      "type": "string",
                      "example": "Password@123"
                    },
                    "mpin": {
                      "type": "string",
                      "example": "1234"
                    },
                    "profileImage": {
                      "type": "string",
                      "format": "binary",
                      "description": "Optional profile image (PNG, JPEG/JPG). Max 2 MB. Omit to leave the image unset or unchanged."
                    }
                  }
                },
                "examples": {
                  "password": {
                    "summary": "Password login",
                    "description": "Include password when the client signs in with a password.",
                    "value": {
                      "name": "Platform Admin",
                      "contactNo": "9876543210",
                      "email": "admin@example.com",
                      "roleId": "11111111-1111-1111-1111-111111111111",
                      "locationPincode": "400001",
                      "gstNo": "27AAPFU0939F1ZV",
                      "gstBusinessName": "Jumbo Steel Traders",
                      "gstRegisteredAddress": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093",
                      "password": "Password@123"
                    }
                  },
                  "mpin": {
                    "summary": "MPIN login",
                    "description": "Include mpin when the client signs in with an MPIN.",
                    "value": {
                      "name": "Platform Admin",
                      "contactNo": "9876543210",
                      "email": "admin@example.com",
                      "roleId": "11111111-1111-1111-1111-111111111111",
                      "locationPincode": "400001",
                      "gstNo": "27AAPFU0939F1ZV",
                      "gstBusinessName": "Jumbo Steel Traders",
                      "gstRegisteredAddress": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093",
                      "mpin": "1234"
                    }
                  },
                  "both": {
                    "summary": "Password and MPIN",
                    "description": "Send both when the client offers password and MPIN login.",
                    "value": {
                      "name": "Platform Admin",
                      "contactNo": "9876543210",
                      "email": "admin@example.com",
                      "roleId": "11111111-1111-1111-1111-111111111111",
                      "locationPincode": "400001",
                      "gstNo": "27AAPFU0939F1ZV",
                      "gstBusinessName": "Jumbo Steel Traders",
                      "gstRegisteredAddress": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093",
                      "password": "Password@123",
                      "mpin": "1234"
                    }
                  },
                  "otp": {
                    "summary": "OTP login",
                    "description": "Omit password and mpin when the client signs in with OTP only.",
                    "value": {
                      "name": "Platform Admin",
                      "contactNo": "9876543210",
                      "email": "admin@example.com",
                      "roleId": "11111111-1111-1111-1111-111111111111",
                      "locationPincode": null,
                      "gstNo": null,
                      "gstBusinessName": null,
                      "gstRegisteredAddress": null
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a user",
          "tags": [
            "Users"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`, plus `isProfileComplete` and multi-select `roleIds`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. `search` matches name, email, contact number, gstNo, and gstBusinessName. `cached` is true when the list was served from cache. Does not include password or mpin.",
          "operationId": "UserController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across name, email, contactNo, gstNo, and gstBusinessName.",
              "schema": {
                "example": "admin",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "createdAt",
                "type": "string",
                "enum": [
                  "name",
                  "email",
                  "contactNo",
                  "gstNo",
                  "gstBusinessName",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "isProfileComplete",
              "required": false,
              "in": "query",
              "description": "Filter by profile completion. True when the user name is non-empty.",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "roleIds",
              "required": false,
              "in": "query",
              "description": "Multi-select filter: match users with any of these role ids.",
              "schema": {
                "example": [
                  "11111111-1111-1111-1111-111111111111"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/UserResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List users",
          "tags": [
            "Users"
          ]
        }
      },
      "/users/{id}": {
        "get": {
          "description": "Does not include password or mpin. Use GET /mpin for the authenticated user MPIN.",
          "operationId": "UserController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a user by id",
          "tags": [
            "Users"
          ]
        },
        "put": {
          "description": "Multipart form. Does not accept `password`. Change a password with POST /auth/forgot-password, POST /auth/reset-password, or POST /auth/change-password. `mpin` is optional. Optional `profileImage` replaces the current image; omit it to keep the current image. JSON is accepted when the image is not being replaced.",
          "operationId": "UserController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "name",
                    "contactNo"
                  ],
                  "properties": {
                    "name": {
                      "type": "string",
                      "example": "Platform Admin"
                    },
                    "contactNo": {
                      "type": "string",
                      "example": "9876543210"
                    },
                    "email": {
                      "type": "string",
                      "nullable": true,
                      "example": "admin@example.com"
                    },
                    "roleId": {
                      "type": "string",
                      "format": "uuid",
                      "nullable": true,
                      "example": "11111111-1111-1111-1111-111111111111"
                    },
                    "locationPincode": {
                      "type": "string",
                      "nullable": true,
                      "example": "400001"
                    },
                    "gstNo": {
                      "type": "string",
                      "nullable": true,
                      "example": "27AAPFU0939F1ZV"
                    },
                    "gstBusinessName": {
                      "type": "string",
                      "nullable": true,
                      "example": "Jumbo Steel Traders"
                    },
                    "gstRegisteredAddress": {
                      "type": "string",
                      "nullable": true,
                      "example": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093"
                    },
                    "mpin": {
                      "type": "string",
                      "example": "5678"
                    },
                    "profileImage": {
                      "type": "string",
                      "format": "binary",
                      "description": "Optional profile image (PNG, JPEG/JPG). Max 2 MB. Omit to leave the image unset or unchanged."
                    }
                  }
                },
                "examples": {
                  "profile": {
                    "summary": "Profile fields",
                    "description": "Password is not accepted. Use the auth password routes to change it.",
                    "value": {
                      "name": "Platform Admin",
                      "contactNo": "9876543210",
                      "email": "admin@example.com",
                      "roleId": "11111111-1111-1111-1111-111111111111",
                      "locationPincode": "400001",
                      "gstNo": "27AAPFU0939F1ZV",
                      "gstBusinessName": "Jumbo Steel Traders",
                      "gstRegisteredAddress": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093"
                    }
                  },
                  "mpin": {
                    "summary": "Set or change MPIN",
                    "description": "Send mpin only when changing it.",
                    "value": {
                      "name": "Platform Admin",
                      "contactNo": "9876543210",
                      "email": "admin@example.com",
                      "roleId": "11111111-1111-1111-1111-111111111111",
                      "locationPincode": "400001",
                      "gstNo": "27AAPFU0939F1ZV",
                      "gstBusinessName": "Jumbo Steel Traders",
                      "gstRegisteredAddress": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093",
                      "mpin": "5678"
                    }
                  },
                  "mpinOnly": {
                    "summary": "Partial update — MPIN only",
                    "description": "PATCH example: update MPIN without other fields.",
                    "value": {
                      "mpin": "5678"
                    }
                  },
                  "locationPincode": {
                    "summary": "Partial update — location pincode",
                    "description": "PATCH example: set locationPincode without other fields.",
                    "value": {
                      "locationPincode": "400001"
                    }
                  },
                  "gstNo": {
                    "summary": "Partial update — GSTIN",
                    "description": "PATCH example: set gstNo without other fields.",
                    "value": {
                      "gstNo": "27AAPFU0939F1ZV"
                    }
                  },
                  "gstBusinessDetails": {
                    "summary": "Partial update — GST business name and registered address",
                    "description": "PATCH example: set gstBusinessName and gstRegisteredAddress without other fields.",
                    "value": {
                      "gstBusinessName": "Jumbo Steel Traders",
                      "gstRegisteredAddress": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a user",
          "tags": [
            "Users"
          ]
        },
        "patch": {
          "description": "Supports `application/json` and `multipart/form-data`. Use JSON when no media file is uploaded, for example `{ \"locationPincode\": \"400001\" }`. Send `multipart/form-data` and a `profileImage` file to add or replace the image. All fields optional. Does not accept `password`. `mpin` can still be updated. Send `profileImage: null` in JSON to remove the current image. Send `gstNo` to add or replace the GSTIN. Send `gstBusinessName` and `gstRegisteredAddress` to add or replace GST business details. Omit a field to leave it unchanged.",
          "operationId": "UserController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "name": {
                      "type": "string",
                      "example": "Platform Admin"
                    },
                    "contactNo": {
                      "type": "string",
                      "example": "9876543210"
                    },
                    "email": {
                      "type": "string",
                      "nullable": true,
                      "example": "admin@example.com"
                    },
                    "roleId": {
                      "type": "string",
                      "format": "uuid",
                      "nullable": true,
                      "example": "11111111-1111-1111-1111-111111111111"
                    },
                    "locationPincode": {
                      "type": "string",
                      "nullable": true,
                      "example": "400001"
                    },
                    "gstNo": {
                      "type": "string",
                      "nullable": true,
                      "example": "29AABCU9603R1ZM"
                    },
                    "gstBusinessName": {
                      "type": "string",
                      "nullable": true,
                      "example": "Jumbo Steel Traders"
                    },
                    "gstRegisteredAddress": {
                      "type": "string",
                      "nullable": true,
                      "example": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093"
                    },
                    "mpin": {
                      "type": "string",
                      "example": "5678"
                    },
                    "profileImage": {
                      "type": "string",
                      "nullable": true,
                      "example": null,
                      "description": "Send null to remove the current profile image. Omit to leave it unchanged. To upload a file, use multipart/form-data."
                    }
                  }
                },
                "examples": {
                  "locationPincode": {
                    "summary": "Partial update — location pincode",
                    "description": "JSON example: update a single field without uploading a file. Use application/json when no media file is sent.",
                    "value": {
                      "locationPincode": "400001"
                    }
                  },
                  "removeProfile": {
                    "summary": "Remove User Profile",
                    "description": "Clear the existing profile image by sending profileImage as null. Other fields stay unchanged.",
                    "value": {
                      "profileImage": null
                    }
                  },
                  "addOrUpdateGstNo": {
                    "summary": "Add / Update GST Number",
                    "description": "Set gstNo to add a GSTIN when none is stored, or send a different valid GSTIN to replace the current one.",
                    "value": {
                      "gstNo": "29AABCU9603R1ZM"
                    }
                  },
                  "addOrUpdateGstBusinessDetails": {
                    "summary": "Add / Update GST Business Name and Registered Address",
                    "description": "Set gstBusinessName and gstRegisteredAddress to add GST business details, or send new values to replace the current ones. Send null to clear either field.",
                    "value": {
                      "gstBusinessName": "Jumbo Steel Traders",
                      "gstRegisteredAddress": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093"
                    }
                  }
                }
              },
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "name": {
                      "type": "string",
                      "example": "Platform Admin"
                    },
                    "contactNo": {
                      "type": "string",
                      "example": "9876543210"
                    },
                    "email": {
                      "type": "string",
                      "nullable": true,
                      "example": "admin@example.com"
                    },
                    "roleId": {
                      "type": "string",
                      "format": "uuid",
                      "nullable": true,
                      "example": "11111111-1111-1111-1111-111111111111"
                    },
                    "locationPincode": {
                      "type": "string",
                      "nullable": true,
                      "example": "400001"
                    },
                    "gstNo": {
                      "type": "string",
                      "nullable": true,
                      "example": "29AABCU9603R1ZM"
                    },
                    "gstBusinessName": {
                      "type": "string",
                      "nullable": true,
                      "example": "Jumbo Steel Traders"
                    },
                    "gstRegisteredAddress": {
                      "type": "string",
                      "nullable": true,
                      "example": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093"
                    },
                    "mpin": {
                      "type": "string",
                      "example": "5678"
                    },
                    "profileImage": {
                      "type": "string",
                      "format": "binary",
                      "description": "Upload a PNG, JPEG, or JPG file to add or replace the profile image. Max 2 MB. Omit to leave the current image unchanged."
                    }
                  }
                },
                "examples": {
                  "addOrUpdateProfile": {
                    "summary": "Add / Update User Profile",
                    "description": "Use multipart/form-data and upload a PNG or JPEG/JPG file in profileImage. The same request adds a new image or replaces the current one. Max 2 MB.",
                    "value": {}
                  },
                  "locationPincode": {
                    "summary": "Partial update — location pincode",
                    "description": "JSON example: update a single field without uploading a file. Use application/json when no media file is sent.",
                    "value": {
                      "locationPincode": "400001"
                    }
                  },
                  "addOrUpdateGstNo": {
                    "summary": "Add / Update GST Number",
                    "description": "Set gstNo to add a GSTIN when none is stored, or send a different valid GSTIN to replace the current one.",
                    "value": {
                      "gstNo": "29AABCU9603R1ZM"
                    }
                  },
                  "addOrUpdateGstBusinessDetails": {
                    "summary": "Add / Update GST Business Name and Registered Address",
                    "description": "Set gstBusinessName and gstRegisteredAddress to add GST business details, or send new values to replace the current ones. Send null to clear either field.",
                    "value": {
                      "gstBusinessName": "Jumbo Steel Traders",
                      "gstRegisteredAddress": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a user",
          "tags": [
            "Users"
          ]
        },
        "delete": {
          "description": "Soft-deletes the user and removes the profile image file from storage when one is set.",
          "operationId": "UserController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a user",
          "tags": [
            "Users"
          ]
        }
      },
      "/users/{id}/status": {
        "put": {
          "operationId": "UserController_updateStatus",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle user active status",
          "tags": [
            "Users"
          ]
        }
      },
      "/users/{id}/profile-image": {
        "put": {
          "description": "Multipart form with required `profileImage` (PNG, JPEG/JPG, max 2 MB). Replaces any existing profile image.",
          "operationId": "UserController_updateProfileImage",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "profileImage"
                  ],
                  "properties": {
                    "profileImage": {
                      "type": "string",
                      "format": "binary",
                      "description": "Profile image file (PNG, JPEG/JPG). Max 2 MB."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Set or replace a user profile image",
          "tags": [
            "Users"
          ]
        },
        "delete": {
          "description": "Clears the optional profile image and deletes the stored file. Returns 404 when the user has no profile image.",
          "operationId": "UserController_removeProfileImage",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Remove a user profile image",
          "tags": [
            "Users"
          ]
        }
      },
      "/auth/refresh-token": {
        "post": {
          "description": "Issues a new access token. Returns the same refresh token with its original expiry; the refresh token is not rotated.",
          "operationId": "AuthSessionController_refresh",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/RefreshTokenDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/AuthTokenResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "summary": "Refresh access token",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/me": {
        "get": {
          "description": "Returns the signed-in user, including locationPincode, gstNo, gstBusinessName, gstRegisteredAddress, profileImage, the default address when one is set, and cartItemCount.",
          "operationId": "AuthSessionController_me",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/AuthProfileResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get the authenticated user profile",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/logout": {
        "post": {
          "operationId": "AuthSessionController_logout",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "type": "object",
                        "properties": {
                          "revoked": {
                            "type": "boolean",
                            "example": true
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Log out and revoke the current session",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/login": {
        "post": {
          "operationId": "AuthPasswordController_login",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/LoginDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/AuthTokenResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "summary": "Login with password",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/forgot-password": {
        "post": {
          "operationId": "AuthPasswordController_forgotPassword",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ForgotPasswordDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": ""
            }
          },
          "summary": "Request a password reset token",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/reset-password": {
        "post": {
          "operationId": "AuthPasswordController_resetPassword",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ResetPasswordDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": ""
            }
          },
          "summary": "Reset password using a reset token",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/change-password": {
        "post": {
          "operationId": "AuthPasswordController_changePassword",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ChangePasswordDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": ""
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Change password for the authenticated user",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/send-otp": {
        "post": {
          "operationId": "AuthOtpController_sendOtp",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/SendOtpDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/SendOtpResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "summary": "Send or resend login OTP",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/verify-otp": {
        "post": {
          "description": "Issues tokens for an existing active user. A contact number with no account creates an end user (empty name, no email, role slug end-user) and then issues tokens.",
          "operationId": "AuthOtpController_verifyOtp",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerifyOtpDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/AuthTokenResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "summary": "Verify OTP and issue tokens",
          "tags": [
            "Auth"
          ]
        }
      },
      "/auth/verify-mpin": {
        "post": {
          "operationId": "AuthMpinController_verifyMpin",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/VerifyMpinDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/AuthTokenResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "summary": "Verify MPIN and issue tokens",
          "tags": [
            "Auth"
          ]
        }
      },
      "/mpin": {
        "get": {
          "operationId": "AuthMpinController_getMpin",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserMpinResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "View the user's MPIN",
          "tags": [
            "Auth"
          ]
        }
      },
      "/leads": {
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`, plus `completion` (open|completed), `openStatus`, `roleId`, `from`, `to`. `search` matches related user name, contactNo, and email. Each item includes user summary, orders[], and timeline[]. `cached` is true when served from cache.",
          "operationId": "LeadController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across related user name, contactNo, and email.",
              "schema": {
                "example": "98765",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "lastEventAt",
                "type": "string",
                "enum": [
                  "status",
                  "lastEventAt",
                  "completedAt",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "completion",
              "required": false,
              "in": "query",
              "description": "`open` = not completed; `completed` = purchase funnel done.",
              "schema": {
                "example": "open",
                "type": "string",
                "enum": [
                  "open",
                  "completed"
                ]
              }
            },
            {
              "name": "openStatus",
              "required": false,
              "in": "query",
              "description": "Filter by current open-stage status (ignored when completed).",
              "schema": {
                "example": "login",
                "type": "string",
                "enum": [
                  "registered",
                  "login",
                  "profile-updated",
                  "address-selection",
                  "add-to-cart",
                  "checkout"
                ]
              }
            },
            {
              "name": "roleId",
              "required": false,
              "in": "query",
              "description": "Filter by the lead user roleId.",
              "schema": {
                "format": "uuid",
                "type": "string"
              }
            },
            {
              "name": "from",
              "required": false,
              "in": "query",
              "description": "Inclusive lower bound on lastEventAt.",
              "schema": {
                "format": "date-time",
                "type": "string"
              }
            },
            {
              "name": "to",
              "required": false,
              "in": "query",
              "description": "Inclusive upper bound on lastEventAt.",
              "schema": {
                "format": "date-time",
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Leads fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/LeadResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List leads",
          "tags": [
            "Leads"
          ]
        }
      },
      "/leads/{id}": {
        "get": {
          "operationId": "LeadController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Lead fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/LeadResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a lead by id",
          "tags": [
            "Leads"
          ]
        }
      },
      "/users/{userId}/user-addresses": {
        "post": {
          "description": "The first address is always set as default. Sending `isDefault: true` on a later address clears the previous default so exactly one default remains.",
          "operationId": "UserAddressController_create",
          "parameters": [
            {
              "name": "userId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateUserAddressDto"
                },
                "examples": {
                  "work": {
                    "summary": "Work address with GST",
                    "description": "Billing-friendly work address with an optional GSTIN.",
                    "value": {
                      "address": "5th Floor, Tech Park, Outer Ring Road",
                      "pincode": "560103",
                      "city": "Bengaluru",
                      "state": "Karnataka",
                      "country": "India",
                      "receiverName": "Rahul Sharma",
                      "receiverContact": "9876543210",
                      "addressType": "WORK",
                      "gstNumber": "29AABCU9603R1ZM",
                      "isDefault": true
                    }
                  },
                  "home": {
                    "summary": "Home address (non-default)",
                    "description": "Residential address; addressName defaults to Home. isDefault false keeps an existing default unchanged. If this is the user's first address, it becomes default anyway.",
                    "value": {
                      "address": "12 Rose Villa, MG Road",
                      "pincode": "411001",
                      "city": "Pune",
                      "state": "Maharashtra",
                      "country": "India",
                      "receiverName": "Priya Sharma",
                      "receiverContact": "9123456789",
                      "addressType": "HOME",
                      "isDefault": false
                    }
                  },
                  "other": {
                    "summary": "Custom label (OTHER)",
                    "description": "addressName is required when addressType is OTHER. Omitting isDefault leaves the current default unchanged (unless this is the first address).",
                    "value": {
                      "address": "Warehouse Gate 3, Industrial Area",
                      "pincode": "382405",
                      "city": "Ahmedabad",
                      "state": "Gujarat",
                      "country": "India",
                      "receiverName": "Site Supervisor",
                      "receiverContact": "9988776655",
                      "addressType": "OTHER",
                      "addressName": "Ahmedabad Warehouse"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserAddressResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create an address for a user",
          "tags": [
            "User Addresses"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. `search` matches address, city, state, pincode, receiverName, receiverContact, gstNumber, and addressName. `cached` is true when the list was served from cache.",
          "operationId": "UserAddressController_list",
          "parameters": [
            {
              "name": "userId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across address, city, state, pincode, receiverName, receiverContact, gstNumber, and addressName.",
              "schema": {
                "example": "Mumbai",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "createdAt",
                "type": "string",
                "enum": [
                  "addressName",
                  "addressType",
                  "city",
                  "pincode",
                  "isDefault",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/UserAddressResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List addresses for a user",
          "tags": [
            "User Addresses"
          ]
        }
      },
      "/users/{userId}/user-addresses/{addressId}": {
        "get": {
          "operationId": "UserAddressController_findById",
          "parameters": [
            {
              "name": "userId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "addressId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserAddressResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a user address by id",
          "tags": [
            "User Addresses"
          ]
        },
        "put": {
          "description": "Setting `isDefault: true` clears any previous default. Setting `isDefault: false` on the current default is rejected; use PUT /users/:userId/user-addresses/:addressId/default on another address instead.",
          "operationId": "UserAddressController_updatePut",
          "parameters": [
            {
              "name": "userId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "addressId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateUserAddressDto"
                },
                "examples": {
                  "replaceWork": {
                    "summary": "Replace — work address",
                    "description": "PUT replaces every field on the address.",
                    "value": {
                      "address": "6th Floor, Tech Park, Outer Ring Road",
                      "pincode": "560103",
                      "city": "Bengaluru",
                      "state": "Karnataka",
                      "country": "India",
                      "receiverName": "Rahul Sharma",
                      "receiverContact": "9876543210",
                      "addressType": "WORK",
                      "gstNumber": "29AABCU9603R1ZM",
                      "isDefault": true
                    }
                  },
                  "replaceHome": {
                    "summary": "Replace — home address (keep non-default)",
                    "description": "isDefault false is only valid when this address is not already the default. To change default, send isDefault true or call PUT /users/:userId/user-addresses/:addressId/default.",
                    "value": {
                      "address": "14 Rose Villa, MG Road",
                      "pincode": "411001",
                      "city": "Pune",
                      "state": "Maharashtra",
                      "country": "India",
                      "receiverName": "Priya Sharma",
                      "receiverContact": "9123456789",
                      "addressType": "HOME",
                      "isDefault": false
                    }
                  },
                  "patchCity": {
                    "summary": "Partial — city only",
                    "description": "PATCH example: update a single field.",
                    "value": {
                      "city": "Mumbai"
                    }
                  },
                  "patchDefault": {
                    "summary": "Partial — set default",
                    "description": "Sets this address as default and clears the previous default for the same user.",
                    "value": {
                      "isDefault": true
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserAddressResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a user address",
          "tags": [
            "User Addresses"
          ]
        },
        "patch": {
          "description": "Setting `isDefault: true` clears any previous default. Setting `isDefault: false` on the current default is rejected; use PUT /users/:userId/user-addresses/:addressId/default on another address instead.",
          "operationId": "UserAddressController_updatePatch",
          "parameters": [
            {
              "name": "userId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "addressId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/PatchUserAddressDto"
                },
                "examples": {
                  "replaceWork": {
                    "summary": "Replace — work address",
                    "description": "PUT replaces every field on the address.",
                    "value": {
                      "address": "6th Floor, Tech Park, Outer Ring Road",
                      "pincode": "560103",
                      "city": "Bengaluru",
                      "state": "Karnataka",
                      "country": "India",
                      "receiverName": "Rahul Sharma",
                      "receiverContact": "9876543210",
                      "addressType": "WORK",
                      "gstNumber": "29AABCU9603R1ZM",
                      "isDefault": true
                    }
                  },
                  "replaceHome": {
                    "summary": "Replace — home address (keep non-default)",
                    "description": "isDefault false is only valid when this address is not already the default. To change default, send isDefault true or call PUT /users/:userId/user-addresses/:addressId/default.",
                    "value": {
                      "address": "14 Rose Villa, MG Road",
                      "pincode": "411001",
                      "city": "Pune",
                      "state": "Maharashtra",
                      "country": "India",
                      "receiverName": "Priya Sharma",
                      "receiverContact": "9123456789",
                      "addressType": "HOME",
                      "isDefault": false
                    }
                  },
                  "patchCity": {
                    "summary": "Partial — city only",
                    "description": "PATCH example: update a single field.",
                    "value": {
                      "city": "Mumbai"
                    }
                  },
                  "patchDefault": {
                    "summary": "Partial — set default",
                    "description": "Sets this address as default and clears the previous default for the same user.",
                    "value": {
                      "isDefault": true
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserAddressResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a user address",
          "tags": [
            "User Addresses"
          ]
        },
        "delete": {
          "description": "The default address cannot be deleted. Set another address as default first, then delete this one.",
          "operationId": "UserAddressController_remove",
          "parameters": [
            {
              "name": "userId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "addressId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserAddressResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a user address",
          "tags": [
            "User Addresses"
          ]
        }
      },
      "/users/{userId}/user-addresses/{addressId}/status": {
        "put": {
          "operationId": "UserAddressController_updateStatus",
          "parameters": [
            {
              "name": "userId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "addressId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserAddressResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle address active status",
          "tags": [
            "User Addresses"
          ]
        }
      },
      "/users/{userId}/user-addresses/{addressId}/default": {
        "put": {
          "description": "Marks this address as default and clears `isDefault` on every other address for the same user.",
          "operationId": "UserAddressController_setDefault",
          "parameters": [
            {
              "name": "userId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "addressId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/UserAddressResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Set an address as the default for the user",
          "tags": [
            "User Addresses"
          ]
        }
      },
      "/cart": {
        "get": {
          "description": "Creates an empty cart when none exists. Lines use live product and variant prices. Unavailable lines stay in the cart with a reason code and are excluded from bill totals. Viewing the cart records the current unit price as lastSeenUnitPrice.",
          "operationId": "CartController_getCart",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Cart fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CartResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get the current user cart",
          "tags": [
            "Cart"
          ]
        },
        "delete": {
          "operationId": "CartController_clear",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/CartResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Clear every line from the cart",
          "tags": [
            "Cart"
          ]
        }
      },
      "/cart/items": {
        "post": {
          "description": "Re-adding the same product and variant increments quantity. Products with variants require variantId.",
          "operationId": "CartController_addItem",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/AddCartItemDto"
                },
                "examples": {
                  "withVariant": {
                    "summary": "TMT bar with variant",
                    "value": {
                      "productId": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
                      "variantId": "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
                      "quantity": 3
                    }
                  },
                  "withoutVariant": {
                    "summary": "Cement bag without variant",
                    "value": {
                      "productId": "eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee",
                      "quantity": 10
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/CartResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Add an item to the cart",
          "tags": [
            "Cart"
          ]
        }
      },
      "/cart/items/{itemId}": {
        "patch": {
          "description": "Quantity 0 removes the line.",
          "operationId": "CartController_updateQuantity",
          "parameters": [
            {
              "name": "itemId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateCartItemQuantityDto"
                },
                "examples": {
                  "change": {
                    "summary": "Set quantity to 2",
                    "value": {
                      "quantity": 2
                    }
                  },
                  "remove": {
                    "summary": "Quantity 0 removes the line",
                    "value": {
                      "quantity": 0
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/CartResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Update cart item quantity",
          "tags": [
            "Cart"
          ]
        },
        "put": {
          "description": "If the target variant is already in the cart, the two lines are merged.",
          "operationId": "CartController_editVariant",
          "parameters": [
            {
              "name": "itemId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/EditCartItemVariantDto"
                },
                "examples": {
                  "edit": {
                    "summary": "Switch grade or form of rod",
                    "value": {
                      "variantId": "cccccccc-cccc-cccc-cccc-cccccccccccc"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/CartResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Edit the variant on a cart line",
          "tags": [
            "Cart"
          ]
        },
        "delete": {
          "operationId": "CartController_removeItem",
          "parameters": [
            {
              "name": "itemId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/CartResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Remove one cart line",
          "tags": [
            "Cart"
          ]
        }
      },
      "/cart/delivery-address": {
        "put": {
          "description": "Stores the selected address and re-prices the cart. Until pincode serviceability exists, any active address pincode is treated as deliverable.",
          "operationId": "CartController_setDeliveryAddress",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/SetCartDeliveryAddressDto"
                },
                "examples": {
                  "deliverHere": {
                    "summary": "Deliver to a saved address",
                    "value": {
                      "addressId": "dddddddd-dddd-dddd-dddd-dddddddddddd"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/CartResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Set the cart delivery address",
          "tags": [
            "Cart"
          ]
        }
      },
      "/cart/validate": {
        "post": {
          "description": "Re-checks availability, quantity, delivery pincode, and live prices. Returns issues and the server-calculated bill. Does not update lastSeenUnitPrice; call GET /cart to acknowledge price changes.",
          "operationId": "CartController_validate",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/CartValidateResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Validate the cart before checkout",
          "tags": [
            "Cart"
          ]
        }
      },
      "/roles": {
        "post": {
          "operationId": "RoleController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateRoleDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/RoleResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a role",
          "tags": [
            "Roles"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. `search` matches name and slug. `cached` is true when the list was served from cache.",
          "operationId": "RoleController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across name and slug.",
              "schema": {
                "example": "admin",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "createdAt",
                "type": "string",
                "enum": [
                  "name",
                  "slug",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/RoleResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List roles",
          "tags": [
            "Roles"
          ]
        }
      },
      "/roles/{id}": {
        "get": {
          "operationId": "RoleController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/RoleResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a role by id",
          "tags": [
            "Roles"
          ]
        },
        "put": {
          "operationId": "RoleController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateRoleDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/RoleResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a role",
          "tags": [
            "Roles"
          ]
        },
        "patch": {
          "operationId": "RoleController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateRoleDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/RoleResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a role",
          "tags": [
            "Roles"
          ]
        },
        "delete": {
          "operationId": "RoleController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/RoleResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a role",
          "tags": [
            "Roles"
          ]
        }
      },
      "/roles/{id}/status": {
        "put": {
          "operationId": "RoleController_updateStatus",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string"
                      },
                      "data": {
                        "$ref": "#/components/schemas/RoleResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle role active status",
          "tags": [
            "Roles"
          ]
        }
      },
      "/categories": {
        "post": {
          "operationId": "CategoryController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateCategoryDto"
                },
                "examples": {
                  "withDescription": {
                    "summary": "With description",
                    "value": {
                      "name": "TMT",
                      "description": "TMT bars, sold by size",
                      "isComingSoon": false,
                      "sortOrder": 0
                    }
                  },
                  "comingSoon": {
                    "summary": "Coming soon category",
                    "value": {
                      "name": "Pipes",
                      "description": "Coming soon to catalog.",
                      "isComingSoon": true,
                      "sortOrder": 1
                    }
                  },
                  "nameOnly": {
                    "summary": "Name only",
                    "value": {
                      "name": "Cement"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a category",
          "tags": [
            "Categories"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. Default sort is `sortOrder` ASC. `search` matches name and description. Each item includes associated `images` and `productsCount` (non-deleted products). `cached` is true when the list was served from cache. When `X-Source` is `app`, `isActive` defaults to `true` and results are ordered by `sortOrder` ASC.",
          "operationId": "CategoryController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across name and description.",
              "schema": {
                "example": "cement",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "sortOrder",
                "type": "string",
                "enum": [
                  "name",
                  "sortOrder",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Categories fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/CategoryResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List categories",
          "tags": [
            "Categories"
          ]
        }
      },
      "/categories/statistics": {
        "get": {
          "description": "Returns total, active, and inactive category counts among non-deleted categories.",
          "operationId": "CategoryController_getStatistics",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category statistics fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryStatisticsResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get category statistics",
          "tags": [
            "Categories"
          ]
        }
      },
      "/categories/{id}": {
        "get": {
          "description": "Includes associated `images` and `productsCount` (non-deleted products) for the category.",
          "operationId": "CategoryController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a category by id",
          "tags": [
            "Categories"
          ]
        },
        "put": {
          "operationId": "CategoryController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateCategoryDto"
                },
                "examples": {
                  "replace": {
                    "summary": "Replace category",
                    "value": {
                      "name": "TMT",
                      "description": "TMT bars, sold by size",
                      "isComingSoon": false,
                      "sortOrder": 0
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a category",
          "tags": [
            "Categories"
          ]
        },
        "patch": {
          "operationId": "CategoryController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateCategoryDto"
                },
                "examples": {
                  "patchName": {
                    "summary": "Patch name only",
                    "value": {
                      "name": "Binding Wire"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a category",
          "tags": [
            "Categories"
          ]
        },
        "delete": {
          "operationId": "CategoryController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a category",
          "tags": [
            "Categories"
          ]
        }
      },
      "/categories/{id}/status": {
        "put": {
          "operationId": "CategoryController_updateStatus",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle category active status",
          "tags": [
            "Categories"
          ]
        }
      },
      "/categories/{categoryId}/images": {
        "post": {
          "description": "Upload one or more images (PNG, JPEG/JPG) for a category in a single request. Max 2 MB per file.",
          "operationId": "CategoryImageController_upload",
          "parameters": [
            {
              "name": "categoryId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "images"
                  ],
                  "properties": {
                    "images": {
                      "type": "array",
                      "items": {
                        "type": "string",
                        "format": "binary"
                      },
                      "description": "One or more category image files (PNG, JPEG/JPG). Max 2 MB each."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category images uploaded successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/CategoryImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Upload category images",
          "tags": [
            "Category Images"
          ]
        },
        "get": {
          "operationId": "CategoryImageController_list",
          "parameters": [
            {
              "name": "categoryId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category images fetched successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/CategoryImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List category images",
          "tags": [
            "Category Images"
          ]
        }
      },
      "/categories/{categoryId}/images/bulk-delete": {
        "post": {
          "description": "Soft-deletes every image in imageIds for the category and removes files from the public folder. If any ID is missing, already deleted, or belongs to another category, the request fails and no image in the batch is deleted.",
          "operationId": "CategoryImageController_bulkRemove",
          "parameters": [
            {
              "name": "categoryId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BulkDeleteCategoryImagesDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category images deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryImageBulkDeleteResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Bulk-delete category images",
          "tags": [
            "Category Images"
          ]
        }
      },
      "/categories/{categoryId}/images/{imageId}": {
        "get": {
          "operationId": "CategoryImageController_findById",
          "parameters": [
            {
              "name": "categoryId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category image fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryImageResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a category image",
          "tags": [
            "Category Images"
          ]
        },
        "patch": {
          "description": "Replaces the image file for an existing category image record (PNG, JPEG/JPG). Max 2 MB.",
          "operationId": "CategoryImageController_replace",
          "parameters": [
            {
              "name": "categoryId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "image"
                  ],
                  "properties": {
                    "image": {
                      "type": "string",
                      "format": "binary",
                      "description": "Replacement image file (PNG, JPEG/JPG). Max 2 MB."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category image updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryImageResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a category image file",
          "tags": [
            "Category Images"
          ]
        },
        "delete": {
          "description": "Soft-deletes the image record and removes the file from the public folder.",
          "operationId": "CategoryImageController_remove",
          "parameters": [
            {
              "name": "categoryId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Category image deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/CategoryImageBulkDeleteResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Delete a category image",
          "tags": [
            "Category Images"
          ]
        }
      },
      "/brands": {
        "post": {
          "operationId": "BrandController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateBrandDto"
                },
                "examples": {
                  "withDescription": {
                    "summary": "With description",
                    "value": {
                      "name": "Jumbo TMT",
                      "description": "Explore all products",
                      "sortOrder": 0
                    }
                  },
                  "nameOnly": {
                    "summary": "Name only",
                    "value": {
                      "name": "Jumbo TMT"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a brand",
          "tags": [
            "Brands"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. Default sort is `sortOrder` ASC. `search` matches name and description. Each item includes associated `images` and `productsCount` (non-deleted products). `cached` is true when the list was served from cache. When `X-Source` is `app`, `isActive` defaults to `true` and results are ordered by `sortOrder` ASC.",
          "operationId": "BrandController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across name and description.",
              "schema": {
                "example": "jumbo",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "sortOrder",
                "type": "string",
                "enum": [
                  "name",
                  "sortOrder",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brands fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/BrandResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List brands",
          "tags": [
            "Brands"
          ]
        }
      },
      "/brands/statistics": {
        "get": {
          "description": "Returns total, active, and inactive brand counts among non-deleted brands.",
          "operationId": "BrandController_getStatistics",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand statistics fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandStatisticsResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get brand statistics",
          "tags": [
            "Brands"
          ]
        }
      },
      "/brands/{id}": {
        "get": {
          "description": "Includes associated `images` and `productsCount` (non-deleted products) for the brand.",
          "operationId": "BrandController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a brand by id",
          "tags": [
            "Brands"
          ]
        },
        "put": {
          "operationId": "BrandController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateBrandDto"
                },
                "examples": {
                  "replace": {
                    "summary": "Replace brand",
                    "value": {
                      "name": "Jumbo TMT",
                      "description": "Explore all products",
                      "sortOrder": 0
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a brand",
          "tags": [
            "Brands"
          ]
        },
        "patch": {
          "operationId": "BrandController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateBrandDto"
                },
                "examples": {
                  "patchName": {
                    "summary": "Patch name only",
                    "value": {
                      "name": "Jumbo Cement"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a brand",
          "tags": [
            "Brands"
          ]
        },
        "delete": {
          "operationId": "BrandController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a brand",
          "tags": [
            "Brands"
          ]
        }
      },
      "/brands/{id}/status": {
        "put": {
          "operationId": "BrandController_updateStatus",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle brand active status",
          "tags": [
            "Brands"
          ]
        }
      },
      "/brands/{brandId}/images": {
        "post": {
          "description": "Upload one or more images (PNG, JPEG/JPG) for a brand in a single request. Max 2 MB per file.",
          "operationId": "BrandImageController_upload",
          "parameters": [
            {
              "name": "brandId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "images"
                  ],
                  "properties": {
                    "images": {
                      "type": "array",
                      "items": {
                        "type": "string",
                        "format": "binary"
                      },
                      "description": "One or more brand image files (PNG, JPEG/JPG). Max 2 MB each."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand images uploaded successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/BrandImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Upload brand images",
          "tags": [
            "Brand Images"
          ]
        },
        "get": {
          "operationId": "BrandImageController_list",
          "parameters": [
            {
              "name": "brandId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand images fetched successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/BrandImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List brand images",
          "tags": [
            "Brand Images"
          ]
        }
      },
      "/brands/{brandId}/images/bulk-delete": {
        "post": {
          "description": "Soft-deletes every image in imageIds for the brand and removes files from the public folder. If any ID is missing, already deleted, or belongs to another brand, the request fails and no image in the batch is deleted.",
          "operationId": "BrandImageController_bulkRemove",
          "parameters": [
            {
              "name": "brandId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BulkDeleteBrandImagesDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand images deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandImageBulkDeleteResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Bulk-delete brand images",
          "tags": [
            "Brand Images"
          ]
        }
      },
      "/brands/{brandId}/images/{imageId}": {
        "get": {
          "operationId": "BrandImageController_findById",
          "parameters": [
            {
              "name": "brandId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand image fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandImageResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a brand image",
          "tags": [
            "Brand Images"
          ]
        },
        "patch": {
          "description": "Replaces the image file for an existing brand image record (PNG, JPEG/JPG). Max 2 MB.",
          "operationId": "BrandImageController_replace",
          "parameters": [
            {
              "name": "brandId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "image"
                  ],
                  "properties": {
                    "image": {
                      "type": "string",
                      "format": "binary",
                      "description": "Replacement image file (PNG, JPEG/JPG). Max 2 MB."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand image updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandImageResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a brand image file",
          "tags": [
            "Brand Images"
          ]
        },
        "delete": {
          "description": "Soft-deletes the image record and removes the file from the public folder.",
          "operationId": "BrandImageController_remove",
          "parameters": [
            {
              "name": "brandId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Brand image deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BrandImageBulkDeleteResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Delete a brand image",
          "tags": [
            "Brand Images"
          ]
        }
      },
      "/banners": {
        "post": {
          "description": "Multipart form: upload exactly one `image` (PNG, JPEG/JPG, max 2 MB) plus `name` and optional `sortOrder`. When `sortOrder` is omitted, the banner is appended after the current max.",
          "operationId": "BannerController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "image",
                    "name"
                  ],
                  "properties": {
                    "image": {
                      "type": "string",
                      "format": "binary",
                      "description": "Single banner image file (PNG, JPEG/JPG). Max 2 MB."
                    },
                    "name": {
                      "type": "string",
                      "example": "Home Hero"
                    },
                    "sortOrder": {
                      "type": "integer",
                      "example": 0
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Banner created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BannerResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a banner",
          "tags": [
            "Banners"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`. Omit `page` and `limit` to return every match without `meta`. Default sort is `sortOrder` ASC. `search` matches name. When `X-Source` is `app`, `isActive` defaults to `true` and results are ordered by `sortOrder` ASC.",
          "operationId": "BannerController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match on name.",
              "schema": {
                "example": "hero",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "sortOrder",
                "type": "string",
                "enum": [
                  "name",
                  "sortOrder",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Banners fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/BannerResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List banners",
          "tags": [
            "Banners"
          ]
        }
      },
      "/banners/reorder": {
        "put": {
          "description": "Bulk-set `sortOrder` for drag-and-drop. All ids must be existing non-deleted banners. Duplicate ids fail the whole request.",
          "operationId": "BannerController_reorder",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ReorderBannersDto"
                },
                "examples": {
                  "reorder": {
                    "summary": "Reorder banners after drag-and-drop",
                    "value": {
                      "items": [
                        {
                          "id": "11111111-1111-1111-1111-111111111111",
                          "sortOrder": 0
                        },
                        {
                          "id": "22222222-2222-2222-2222-222222222222",
                          "sortOrder": 1
                        },
                        {
                          "id": "33333333-3333-3333-3333-333333333333",
                          "sortOrder": 2
                        }
                      ]
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Banners reordered successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/BannerResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Reorder banners",
          "tags": [
            "Banners"
          ]
        }
      },
      "/banners/{id}": {
        "get": {
          "operationId": "BannerController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Banner fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BannerResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a banner by id",
          "tags": [
            "Banners"
          ]
        },
        "put": {
          "description": "Multipart form. `name` is required. `image` is optional; omit it to keep the current single image.",
          "operationId": "BannerController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "name"
                  ],
                  "properties": {
                    "image": {
                      "type": "string",
                      "format": "binary",
                      "description": "Optional replacement image (PNG, JPEG/JPG). Max 2 MB."
                    },
                    "name": {
                      "type": "string",
                      "example": "Home Hero"
                    },
                    "sortOrder": {
                      "type": "integer",
                      "example": 0
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Banner updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BannerResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a banner",
          "tags": [
            "Banners"
          ]
        },
        "patch": {
          "description": "Multipart form. `name`, `sortOrder`, and `image` are optional. Omit `image` to keep the current single image.",
          "operationId": "BannerController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "image": {
                      "type": "string",
                      "format": "binary",
                      "description": "Optional replacement image (PNG, JPEG/JPG). Max 2 MB."
                    },
                    "name": {
                      "type": "string",
                      "example": "Home Hero"
                    },
                    "sortOrder": {
                      "type": "integer",
                      "example": 1
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Banner updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BannerResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a banner",
          "tags": [
            "Banners"
          ]
        },
        "delete": {
          "description": "Soft-deletes the banner and removes its single image file from storage.",
          "operationId": "BannerController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Banner deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BannerResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a banner",
          "tags": [
            "Banners"
          ]
        }
      },
      "/banners/{id}/status": {
        "put": {
          "operationId": "BannerController_updateStatus",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Banner status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/BannerResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle banner active status",
          "tags": [
            "Banners"
          ]
        }
      },
      "/units": {
        "post": {
          "operationId": "UnitController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateUnitDto"
                },
                "examples": {
                  "active": {
                    "summary": "Active unit",
                    "value": {
                      "name": "Coil",
                      "shortCode": "coil",
                      "isActive": true
                    }
                  },
                  "inactive": {
                    "summary": "Inactive unit",
                    "value": {
                      "name": "Coil",
                      "shortCode": "coil",
                      "isActive": false
                    }
                  },
                  "defaultsActive": {
                    "summary": "Defaults to active",
                    "value": {
                      "name": "Bhari",
                      "shortCode": "bh"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Unit created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/UnitResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a unit",
          "tags": [
            "Units"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. `search` matches name and shortCode. `cached` is true when the list was served from cache.",
          "operationId": "UnitController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across name and shortCode.",
              "schema": {
                "example": "coil",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "createdAt",
                "type": "string",
                "enum": [
                  "name",
                  "shortCode",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Units fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/UnitResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List units",
          "tags": [
            "Units"
          ]
        }
      },
      "/units/statistics": {
        "get": {
          "description": "Returns total, active, and inactive unit counts among non-deleted units.",
          "operationId": "UnitController_getStatistics",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Unit statistics fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/UnitStatisticsResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get unit statistics",
          "tags": [
            "Units"
          ]
        }
      },
      "/units/{id}": {
        "get": {
          "operationId": "UnitController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Unit fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/UnitResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a unit by id",
          "tags": [
            "Units"
          ]
        },
        "put": {
          "operationId": "UnitController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateUnitDto"
                },
                "examples": {
                  "replace": {
                    "summary": "Replace unit",
                    "value": {
                      "name": "Coil",
                      "shortCode": "coil",
                      "isActive": true
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Unit updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/UnitResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a unit",
          "tags": [
            "Units"
          ]
        },
        "patch": {
          "operationId": "UnitController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateUnitDto"
                },
                "examples": {
                  "patchName": {
                    "summary": "Patch name only",
                    "value": {
                      "name": "Kilogram"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Unit updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/UnitResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a unit",
          "tags": [
            "Units"
          ]
        },
        "delete": {
          "operationId": "UnitController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Unit deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/UnitResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a unit",
          "tags": [
            "Units"
          ]
        }
      },
      "/units/{id}/status": {
        "put": {
          "operationId": "UnitController_updateStatus",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Unit status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/UnitResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle unit active status",
          "tags": [
            "Units"
          ]
        }
      },
      "/products": {
        "post": {
          "description": "Optional `featureHighlights` (text only; icons uploaded later) and `specHighlights` are created with the product. Images use nested upload routes.",
          "operationId": "ProductController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateProductDto"
                },
                "examples": {
                  "withHighlights": {
                    "summary": "Full create with feature and specification highlights",
                    "value": {
                      "productName": "TMT Bar 12mm",
                      "categoryId": "11111111-1111-1111-1111-111111111111",
                      "brandId": "22222222-2222-2222-2222-222222222222",
                      "customerBuyUnitId": "33333333-3333-3333-3333-333333333333",
                      "adSellUnitId": "44444444-4444-4444-4444-444444444444",
                      "conversionRate": 1000,
                      "rate": 55000,
                      "mrp": 62000,
                      "shortDescription": "High-grade TMT for construction.",
                      "description": "Full product description for catalog detail pages.",
                      "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                      "featureHighlights": [
                        {
                          "shortTitle": "Strong",
                          "shortDescription": "Build",
                          "sortOrder": 0
                        },
                        {
                          "shortTitle": "Durable",
                          "shortDescription": "Long lasting",
                          "sortOrder": 1
                        }
                      ],
                      "specHighlights": [
                        {
                          "label": "Diameter",
                          "value": "12mm",
                          "sortOrder": 0
                        },
                        {
                          "label": "Grade",
                          "value": "Fe 500D",
                          "sortOrder": 1
                        },
                        {
                          "label": "Length",
                          "value": "12m",
                          "sortOrder": 2
                        }
                      ]
                    }
                  },
                  "withSpecHighlights": {
                    "summary": "Create with specification highlights only",
                    "value": {
                      "productName": "TMT Bar 12mm",
                      "categoryId": "11111111-1111-1111-1111-111111111111",
                      "brandId": "22222222-2222-2222-2222-222222222222",
                      "customerBuyUnitId": "33333333-3333-3333-3333-333333333333",
                      "adSellUnitId": "44444444-4444-4444-4444-444444444444",
                      "conversionRate": 1000,
                      "rate": 55000,
                      "mrp": 62000,
                      "shortDescription": "High-grade TMT for construction.",
                      "description": "Full product description for catalog detail pages.",
                      "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                      "specHighlights": [
                        {
                          "label": "Diameter",
                          "value": "12mm",
                          "sortOrder": 0
                        },
                        {
                          "label": "Grade",
                          "value": "Fe 500D",
                          "sortOrder": 1
                        },
                        {
                          "label": "Length",
                          "value": "12m",
                          "sortOrder": 2
                        }
                      ]
                    }
                  },
                  "withDescriptions": {
                    "summary": "With descriptions and return policy (no specs)",
                    "value": {
                      "productName": "TMT Bar 12mm",
                      "categoryId": "11111111-1111-1111-1111-111111111111",
                      "shortDescription": "High-grade TMT for construction.",
                      "description": "Full product description for catalog detail pages.",
                      "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                      "brandId": "22222222-2222-2222-2222-222222222222",
                      "customerBuyUnitId": "33333333-3333-3333-3333-333333333333",
                      "adSellUnitId": "44444444-4444-4444-4444-444444444444",
                      "conversionRate": 1000,
                      "rate": 55000,
                      "mrp": 62000
                    }
                  },
                  "nameAndCategory": {
                    "summary": "Name and category only",
                    "value": {
                      "productName": "Cement 50kg",
                      "categoryId": "11111111-1111-1111-1111-111111111111"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a product",
          "tags": [
            "Products"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`, plus multi-select `brandIds`, `categoryIds`, `productIds`, `adSellUnitIds`, `customerBuyUnitIds`, and `variationFilters`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. `search` matches productName, shortDescription, and description. `variationFilters` is a JSON array of `{ name, values }`. Only extra attributes enabled in the active brand or category filter configuration are applied. Each item includes related summary objects (`category`, `brand`, `customerBuyUnit`, `adSellUnit` with `id` + `name` only) plus product `images`, `featureHighlights`, `specHighlights`, and `optionsCount` (live variants that are not removed). `cached` is true when the list was served from cache.",
          "operationId": "ProductController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across productName, shortDescription, and description.",
              "schema": {
                "example": "TMT",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "createdAt",
                "type": "string",
                "enum": [
                  "productName",
                  "categoryId",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "brandIds",
              "required": false,
              "in": "query",
              "description": "Multi-select filter: match products in any of these brands.",
              "schema": {
                "example": [
                  "22222222-2222-2222-2222-222222222222"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "categoryIds",
              "required": false,
              "in": "query",
              "description": "Multi-select filter: match products in any of these categories.",
              "schema": {
                "example": [
                  "11111111-1111-1111-1111-111111111111"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "adSellUnitIds",
              "required": false,
              "in": "query",
              "description": "Multi-select filter: match products with any of these AD sell units.",
              "schema": {
                "example": [
                  "44444444-4444-4444-4444-444444444444"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "customerBuyUnitIds",
              "required": false,
              "in": "query",
              "description": "Multi-select filter: match products with any of these customer buy units.",
              "schema": {
                "example": [
                  "33333333-3333-3333-3333-333333333333"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "productIds",
              "required": false,
              "in": "query",
              "description": "Multi-select filter: match any of these products.",
              "schema": {
                "example": [
                  "55555555-5555-5555-5555-555555555555"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "variationFilters",
              "required": false,
              "in": "query",
              "description": "JSON array of variation filters. Each item has `name` and `values`. Values in one attribute are matched with OR. Different attributes are matched with AND. Only attributes enabled in the active brand or category filter configuration are applied.",
              "schema": {
                "example": "[{\"name\":\"Diameter\",\"values\":[\"12mm\",\"16mm\"]}]",
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Products fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductListItemResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List products",
          "tags": [
            "Products"
          ]
        }
      },
      "/products/filters": {
        "get": {
          "description": "Returns default listing filters (`categories`, `brands`, `products`, `customerBuyUnits`, `adSellUnits`) for matching products. Extra variation `attributes` come from the active brand or category filter configuration. Brand configurations win over category configurations. When neither is configured, `attributes` is empty and `appliedScope` is `none`. Pass `categoryIds`, `brandIds`, `productIds`, and `isActive` to narrow the options.",
          "operationId": "ProductController_listFilters",
          "parameters": [
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "categoryIds",
              "required": false,
              "in": "query",
              "description": "Limit filter options to products in any of these categories.",
              "schema": {
                "example": [
                  "11111111-1111-1111-1111-111111111111"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "brandIds",
              "required": false,
              "in": "query",
              "description": "Limit filter options to products in any of these brands.",
              "schema": {
                "example": [
                  "22222222-2222-2222-2222-222222222222"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "productIds",
              "required": false,
              "in": "query",
              "description": "Limit filter options to these products.",
              "schema": {
                "example": [
                  "55555555-5555-5555-5555-555555555555"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filters fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFiltersResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get product listing filters",
          "tags": [
            "Products"
          ]
        }
      },
      "/products/{id}": {
        "get": {
          "description": "Includes product `images`, `featureHighlights`, `specHighlights`, `variationAttributes`, and `variants`, plus full related objects for `category`, `brand`, `customerBuyUnit`, and `adSellUnit` (category/brand include nested images). `variationAttributes` matches GET /products/:productId/variation-attributes. `variants` matches GET /products/:productId/variants.",
          "operationId": "ProductController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a product by id",
          "tags": [
            "Products"
          ]
        },
        "put": {
          "operationId": "ProductController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateProductDto"
                },
                "examples": {
                  "replace": {
                    "summary": "Replace product",
                    "value": {
                      "productName": "TMT Bar 12mm",
                      "categoryId": "11111111-1111-1111-1111-111111111111",
                      "brandId": "22222222-2222-2222-2222-222222222222",
                      "customerBuyUnitId": "33333333-3333-3333-3333-333333333333",
                      "adSellUnitId": "44444444-4444-4444-4444-444444444444",
                      "conversionRate": 1000,
                      "rate": 55000,
                      "mrp": 62000,
                      "shortDescription": "High-grade TMT for construction.",
                      "description": "Full product description for catalog detail pages.",
                      "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a product",
          "tags": [
            "Products"
          ]
        },
        "patch": {
          "operationId": "ProductController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateProductDto"
                },
                "examples": {
                  "patchName": {
                    "summary": "Patch product name only",
                    "value": {
                      "productName": "TMT Bar 16mm"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a product",
          "tags": [
            "Products"
          ]
        },
        "delete": {
          "operationId": "ProductController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a product",
          "tags": [
            "Products"
          ]
        }
      },
      "/products/{id}/status": {
        "put": {
          "operationId": "ProductController_updateStatus",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle product active status",
          "tags": [
            "Products"
          ]
        }
      },
      "/products/{productId}/images": {
        "post": {
          "description": "Upload one or more images (PNG, JPEG/JPG) for a product in a single request. Max 2 MB per file.",
          "operationId": "ProductImageController_upload",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "images"
                  ],
                  "properties": {
                    "images": {
                      "type": "array",
                      "items": {
                        "type": "string",
                        "format": "binary"
                      },
                      "description": "One or more product image files (PNG, JPEG/JPG). Max 2 MB each."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product images uploaded successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Upload product images",
          "tags": [
            "Product Images"
          ]
        },
        "get": {
          "operationId": "ProductImageController_list",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product images fetched successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List product images",
          "tags": [
            "Product Images"
          ]
        }
      },
      "/products/{productId}/images/bulk-delete": {
        "post": {
          "description": "Soft-deletes every image in imageIds for the product and removes files from the public folder. If any ID is missing, already deleted, or belongs to another product, the request fails and no image in the batch is deleted.",
          "operationId": "ProductImageController_bulkRemove",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BulkDeleteProductImagesDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product images deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductImageBulkDeleteResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Bulk-delete product images",
          "tags": [
            "Product Images"
          ]
        }
      },
      "/products/{productId}/images/{imageId}": {
        "get": {
          "operationId": "ProductImageController_findById",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product image fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductImageResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a product image",
          "tags": [
            "Product Images"
          ]
        },
        "patch": {
          "description": "Replaces the image file for an existing product image record (PNG, JPEG/JPG). Max 2 MB.",
          "operationId": "ProductImageController_replace",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "image"
                  ],
                  "properties": {
                    "image": {
                      "type": "string",
                      "format": "binary",
                      "description": "Replacement image file (PNG, JPEG/JPG). Max 2 MB."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product image updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductImageResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a product image file",
          "tags": [
            "Product Images"
          ]
        },
        "delete": {
          "description": "Soft-deletes the image record and removes the file from the public folder.",
          "operationId": "ProductImageController_remove",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "imageId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product image deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductImageBulkDeleteResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Delete a product image",
          "tags": [
            "Product Images"
          ]
        }
      },
      "/products/{productId}/feature-highlights": {
        "put": {
          "description": "Full sync: items with `id` update, items without `id` create (icon null until uploaded), existing rows omitted from `items` are soft-deleted. Send `items: []` to clear all.",
          "operationId": "ProductFeatureHighlightController_replaceAll",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BulkReplaceProductFeatureHighlightsDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlights updated successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Bulk replace product feature highlights",
          "tags": [
            "Product Feature Highlights"
          ]
        },
        "delete": {
          "description": "Soft-deletes every feature highlight for the product.",
          "operationId": "ProductFeatureHighlightController_clearAll",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlights cleared successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                        },
                        "example": []
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Clear all product feature highlights",
          "tags": [
            "Product Feature Highlights"
          ]
        },
        "post": {
          "description": "Multipart form: upload `icon` (PNG, JPEG/JPG, max 2 MB) plus `shortTitle`, `shortDescription`, and optional `sortOrder`.",
          "operationId": "ProductFeatureHighlightController_create",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "icon",
                    "shortTitle",
                    "shortDescription"
                  ],
                  "properties": {
                    "icon": {
                      "type": "string",
                      "format": "binary",
                      "description": "Icon image file (PNG, JPEG/JPG). Max 2 MB."
                    },
                    "shortTitle": {
                      "type": "string",
                      "example": "Strong"
                    },
                    "shortDescription": {
                      "type": "string",
                      "example": "Build"
                    },
                    "sortOrder": {
                      "type": "integer",
                      "example": 0
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlight created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a product feature highlight",
          "tags": [
            "Product Feature Highlights"
          ]
        },
        "get": {
          "operationId": "ProductFeatureHighlightController_list",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlights fetched successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List product feature highlights",
          "tags": [
            "Product Feature Highlights"
          ]
        }
      },
      "/products/{productId}/feature-highlights/icons": {
        "post": {
          "description": "Upload one or more icons and assign each file to a feature highlight of this product. assignments is a JSON array of { id, fileIndex }. fileIndex is the index in icons. Only assigned highlights are updated. Max 2 MB per file.",
          "operationId": "ProductFeatureHighlightController_replaceIcons",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "icons",
                    "assignments"
                  ],
                  "properties": {
                    "icons": {
                      "type": "array",
                      "items": {
                        "type": "string",
                        "format": "binary"
                      },
                      "description": "PNG, JPEG, or JPG files. Max 2 MB each."
                    },
                    "assignments": {
                      "type": "string",
                      "example": "[{\"id\":\"a1b2c3d4-e5f6-7890-abcd-ef1234567890\",\"fileIndex\":0},{\"id\":\"b2c3d4e5-f6a7-8901-bcde-f12345678901\",\"fileIndex\":1}]",
                      "description": "JSON array. Each item assigns icons[fileIndex] to a feature highlight id. Unassigned highlights keep their current icon."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Feature highlight icons uploaded successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Upload feature highlight icons",
          "tags": [
            "Product Feature Highlights"
          ]
        }
      },
      "/products/{productId}/feature-highlights/{id}": {
        "get": {
          "operationId": "ProductFeatureHighlightController_findById",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlight fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a product feature highlight",
          "tags": [
            "Product Feature Highlights"
          ]
        },
        "put": {
          "description": "Multipart form: `shortTitle` and `shortDescription` required. Optional `icon` file replaces the existing icon. Optional `sortOrder`.",
          "operationId": "ProductFeatureHighlightController_updatePut",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "shortTitle",
                    "shortDescription"
                  ],
                  "properties": {
                    "icon": {
                      "type": "string",
                      "format": "binary",
                      "description": "Optional replacement icon (PNG, JPEG/JPG). Max 2 MB."
                    },
                    "shortTitle": {
                      "type": "string",
                      "example": "Strong"
                    },
                    "shortDescription": {
                      "type": "string",
                      "example": "Build"
                    },
                    "sortOrder": {
                      "type": "integer",
                      "example": 0
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlight updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a product feature highlight",
          "tags": [
            "Product Feature Highlights"
          ]
        },
        "patch": {
          "description": "Multipart form: any of `shortTitle`, `shortDescription`, `sortOrder`, and optional `icon` file.",
          "operationId": "ProductFeatureHighlightController_updatePatch",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "icon": {
                      "type": "string",
                      "format": "binary",
                      "description": "Optional replacement icon (PNG, JPEG/JPG). Max 2 MB."
                    },
                    "shortTitle": {
                      "type": "string",
                      "example": "Strong"
                    },
                    "shortDescription": {
                      "type": "string",
                      "example": "Build"
                    },
                    "sortOrder": {
                      "type": "integer",
                      "example": 0
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlight updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a product feature highlight",
          "tags": [
            "Product Feature Highlights"
          ]
        },
        "delete": {
          "operationId": "ProductFeatureHighlightController_remove",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlight deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a product feature highlight",
          "tags": [
            "Product Feature Highlights"
          ]
        }
      },
      "/products/{productId}/feature-highlights/{id}/status": {
        "put": {
          "operationId": "ProductFeatureHighlightController_updateStatus",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product feature highlight status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle product feature highlight status",
          "tags": [
            "Product Feature Highlights"
          ]
        }
      },
      "/products/{productId}/spec-highlights": {
        "put": {
          "description": "Full sync: items with `id` update, items without `id` create, existing rows omitted from `items` are soft-deleted. Send `items: []` to clear all.",
          "operationId": "ProductSpecHighlightController_replaceAll",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BulkReplaceProductSpecHighlightsDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlights updated successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Bulk replace product spec highlights",
          "tags": [
            "Product Spec Highlights"
          ]
        },
        "delete": {
          "description": "Soft-deletes every spec highlight for the product.",
          "operationId": "ProductSpecHighlightController_clearAll",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlights cleared successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                        },
                        "example": []
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Clear all product spec highlights",
          "tags": [
            "Product Spec Highlights"
          ]
        },
        "post": {
          "operationId": "ProductSpecHighlightController_create",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateProductSpecHighlightDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlight created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a product spec highlight",
          "tags": [
            "Product Spec Highlights"
          ]
        },
        "get": {
          "operationId": "ProductSpecHighlightController_list",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlights fetched successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List product spec highlights",
          "tags": [
            "Product Spec Highlights"
          ]
        }
      },
      "/products/{productId}/spec-highlights/{id}": {
        "get": {
          "operationId": "ProductSpecHighlightController_findById",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlight fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a product spec highlight",
          "tags": [
            "Product Spec Highlights"
          ]
        },
        "put": {
          "operationId": "ProductSpecHighlightController_updatePut",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateProductSpecHighlightDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlight updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a product spec highlight",
          "tags": [
            "Product Spec Highlights"
          ]
        },
        "patch": {
          "operationId": "ProductSpecHighlightController_updatePatch",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateProductSpecHighlightDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlight updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a product spec highlight",
          "tags": [
            "Product Spec Highlights"
          ]
        },
        "delete": {
          "operationId": "ProductSpecHighlightController_remove",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlight deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a product spec highlight",
          "tags": [
            "Product Spec Highlights"
          ]
        }
      },
      "/products/{productId}/spec-highlights/{id}/status": {
        "put": {
          "operationId": "ProductSpecHighlightController_updateStatus",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product spec highlight status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle product spec highlight status",
          "tags": [
            "Product Spec Highlights"
          ]
        }
      },
      "/products/{productId}/variation-attributes": {
        "post": {
          "description": "Replaces the live attribute set for the product. Values are matched by name so existing rows keep their ids. An empty attributes array clears every live attribute. Does not generate variants.",
          "operationId": "ProductVariationAttributeController_replace",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateProductVariationAttributesDto"
                },
                "examples": {
                  "grade": {
                    "summary": "Grade with extra and lower price",
                    "value": {
                      "attributes": [
                        {
                          "name": "Grade",
                          "values": [
                            {
                              "value": "550D",
                              "hintText": "High tensile strength for heavy structures.",
                              "adjustmentType": "extra",
                              "adjustmentAmount": 1500
                            },
                            {
                              "value": "500",
                              "hintText": "Standard grade for general construction.",
                              "adjustmentType": "lower",
                              "adjustmentAmount": 0
                            },
                            {
                              "value": "600",
                              "hintText": "Higher strength for demanding loads.",
                              "adjustmentType": "extra",
                              "adjustmentAmount": 2000
                            }
                          ]
                        }
                      ]
                    }
                  },
                  "clear": {
                    "summary": "Clear every variation attribute",
                    "value": {
                      "attributes": []
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Variation attributes saved successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductVariationAttributeResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Save variation attributes",
          "tags": [
            "Product Variation Attributes"
          ]
        },
        "get": {
          "operationId": "ProductVariationAttributeController_list",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Variation attributes fetched successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductVariationAttributeResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List variation attributes",
          "tags": [
            "Product Variation Attributes"
          ]
        },
        "delete": {
          "description": "Soft-deletes every live variation attribute and value for the product. Does not generate variants.",
          "operationId": "ProductVariationAttributeController_clearAll",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Variation attributes cleared successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductVariationAttributeResponseDto"
                        },
                        "example": []
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Clear all variation attributes",
          "tags": [
            "Product Variation Attributes"
          ]
        }
      },
      "/products/{productId}/variation-attribute-value-images": {
        "post": {
          "description": "Upload one or more images and assign each file to one attribute value of this product. assignments is a JSON array of { attributeValueId, fileIndex }. Each value keeps one image; a new upload replaces the previous image. Max 2 MB per file.",
          "operationId": "ProductVariationAttributeValueImageController_upload",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "images",
                    "assignments"
                  ],
                  "properties": {
                    "images": {
                      "type": "array",
                      "items": {
                        "type": "string",
                        "format": "binary"
                      },
                      "description": "PNG, JPEG, or JPG files. Max 2 MB each."
                    },
                    "assignments": {
                      "type": "string",
                      "example": "[{\"attributeValueId\":\"a1b2c3d4-e5f6-7890-abcd-ef1234567890\",\"fileIndex\":0},{\"attributeValueId\":\"b2c3d4e5-f6a7-8901-bcde-f12345678901\",\"fileIndex\":1}]",
                      "description": "JSON array. Each item assigns images[fileIndex] to attributeValueId. One value can appear only once."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Attribute value images uploaded successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductVariationAttributeValueImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Upload images onto multiple attribute values",
          "tags": [
            "Product Variation Attribute Value Images"
          ]
        }
      },
      "/products/{productId}/variation-attribute-value-images/bulk-delete": {
        "post": {
          "description": "Soft-deletes every image in imageIds for this product and removes the files. Image ids may belong to different attribute values. If any id is missing, already deleted, or belongs to another product, nothing in the batch is deleted.",
          "operationId": "ProductVariationAttributeValueImageController_bulkRemove",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BulkDeleteProductVariationAttributeValueImagesDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Attribute value images deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductVariationAttributeValueImageBulkDeleteResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Remove images from multiple attribute values",
          "tags": [
            "Product Variation Attribute Value Images"
          ]
        }
      },
      "/products/{productId}/variants": {
        "post": {
          "description": "Builds one variant per combination of attribute values. Existing combinations keep SKU, images, status, and price override. New combinations start active. A removed combination with orders stays inactive. When the product has no live attributes, every variant without orders is removed.",
          "operationId": "ProductVariantController_generate",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product variants generated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductVariantGenerateResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Generate variants from saved attributes",
          "tags": [
            "Product Variants"
          ]
        },
        "get": {
          "description": "Returns the product variants with options and the saved images for each variant.",
          "operationId": "ProductVariantController_list",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product variants fetched successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductVariantResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List product variants",
          "tags": [
            "Product Variants"
          ]
        }
      },
      "/products/{productId}/variants/{variantId}/status": {
        "put": {
          "description": "Enables or disables one live combination. Inactive combinations stay visible to admin and cannot be added to cart. Removed combinations cannot change status.",
          "operationId": "ProductVariantController_updateStatus",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "variantId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product variant status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductVariantResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle variant active status",
          "tags": [
            "Product Variants"
          ]
        }
      },
      "/products/{productId}/variant-images": {
        "post": {
          "description": "Upload one or more images and assign each file to a variant of this product. assignments is a JSON array of { variantId, fileIndex }. fileIndex is the index in images. Max 2 MB per file.",
          "operationId": "ProductVariantImageController_upload",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "multipart/form-data": {
                "schema": {
                  "type": "object",
                  "required": [
                    "images",
                    "assignments"
                  ],
                  "properties": {
                    "images": {
                      "type": "array",
                      "items": {
                        "type": "string",
                        "format": "binary"
                      },
                      "description": "PNG, JPEG, or JPG files. Max 2 MB each."
                    },
                    "assignments": {
                      "type": "string",
                      "example": "[{\"variantId\":\"a1b2c3d4-e5f6-7890-abcd-ef1234567890\",\"fileIndex\":0},{\"variantId\":\"b2c3d4e5-f6a7-8901-bcde-f12345678901\",\"fileIndex\":1}]",
                      "description": "JSON array. Each item assigns images[fileIndex] to variantId. One request can cover multiple variants."
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Variant images uploaded successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductVariantImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Upload images onto multiple variants",
          "tags": [
            "Product Variant Images"
          ]
        },
        "get": {
          "description": "Returns the active variant images for this product, including the variant each image belongs to.",
          "operationId": "ProductVariantImageController_list",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Variant images fetched successfully."
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductVariantImageResponseDto"
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List variant images",
          "tags": [
            "Product Variant Images"
          ]
        }
      },
      "/products/{productId}/variant-images/bulk-delete": {
        "post": {
          "description": "Soft-deletes every image in imageIds for this product and removes the files. Image ids may belong to different variants. If any id is missing, already deleted, or belongs to another product, nothing in the batch is deleted.",
          "operationId": "ProductVariantImageController_bulkRemove",
          "parameters": [
            {
              "name": "productId",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/BulkDeleteProductVariantImagesDto"
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Variant images deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductVariantImageBulkDeleteResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Remove images from multiple variants",
          "tags": [
            "Product Variant Images"
          ]
        }
      },
      "/product-filter-configs": {
        "post": {
          "operationId": "ProductFilterConfigController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateProductFilterConfigDto"
                },
                "examples": {
                  "category": {
                    "summary": "Category filters for TMT",
                    "value": {
                      "scopeType": "category",
                      "categoryId": "11111111-1111-1111-1111-111111111111",
                      "items": [
                        {
                          "attributeName": "Diameter",
                          "sortOrder": 0,
                          "isActive": true
                        },
                        {
                          "attributeName": "Grade",
                          "sortOrder": 1,
                          "isActive": true
                        }
                      ]
                    }
                  },
                  "brand": {
                    "summary": "Brand filters for Jumbo",
                    "value": {
                      "scopeType": "brand",
                      "brandId": "22222222-2222-2222-2222-222222222222",
                      "items": [
                        {
                          "attributeName": "Grade",
                          "sortOrder": 0,
                          "isActive": true
                        },
                        {
                          "attributeName": "Length",
                          "sortOrder": 1,
                          "isActive": false
                        }
                      ]
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filter configuration created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFilterConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create a product filter configuration",
          "tags": [
            "Product Filter Configs"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. `search` matches scopeName and scopeType. Each item includes related summary objects (`category`, `brand` with `id` + `name` only) and configured items. `cached` is true when the list was served from cache.",
          "operationId": "ProductFilterConfigController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across scopeName and scopeType.",
              "schema": {
                "example": "TMT",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "createdAt",
                "type": "string",
                "enum": [
                  "scopeName",
                  "scopeType",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filter configurations fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/ProductFilterConfigResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List product filter configurations",
          "tags": [
            "Product Filter Configs"
          ]
        }
      },
      "/product-filter-configs/attribute-names": {
        "get": {
          "description": "Returns distinct variation attribute names from products. Pass `categoryId` or `brandId` to limit the names to that scope.",
          "operationId": "ProductFilterConfigController_listAttributeNames",
          "parameters": [
            {
              "name": "categoryId",
              "required": false,
              "in": "query",
              "schema": {
                "format": "uuid",
                "example": "11111111-1111-1111-1111-111111111111",
                "type": "string"
              }
            },
            {
              "name": "brandId",
              "required": false,
              "in": "query",
              "schema": {
                "format": "uuid",
                "example": "22222222-2222-2222-2222-222222222222",
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filter attribute names fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFilterAttributeNamesResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List available variation attribute names",
          "tags": [
            "Product Filter Configs"
          ]
        }
      },
      "/product-filter-configs/listing-preview": {
        "get": {
          "description": "Returns variation attributes and values from products. Pass `categoryId` or `brandId` to limit the preview to that scope.",
          "operationId": "ProductFilterConfigController_listListingPreview",
          "parameters": [
            {
              "name": "categoryId",
              "required": false,
              "in": "query",
              "schema": {
                "format": "uuid",
                "example": "11111111-1111-1111-1111-111111111111",
                "type": "string"
              }
            },
            {
              "name": "brandId",
              "required": false,
              "in": "query",
              "schema": {
                "format": "uuid",
                "example": "22222222-2222-2222-2222-222222222222",
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product listing filter preview fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFilterListingPreviewResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Preview product listing filters",
          "tags": [
            "Product Filter Configs"
          ]
        }
      },
      "/product-filter-configs/{id}": {
        "get": {
          "operationId": "ProductFilterConfigController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filter configuration fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFilterConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get a product filter configuration by id",
          "tags": [
            "Product Filter Configs"
          ]
        },
        "put": {
          "operationId": "ProductFilterConfigController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateProductFilterConfigDto"
                },
                "examples": {
                  "replaceItems": {
                    "summary": "Replace configured filters and order",
                    "value": {
                      "items": [
                        {
                          "attributeName": "Grade",
                          "sortOrder": 0,
                          "isActive": true
                        },
                        {
                          "attributeName": "Diameter",
                          "sortOrder": 1,
                          "isActive": true
                        }
                      ]
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filter configuration updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFilterConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace a product filter configuration",
          "tags": [
            "Product Filter Configs"
          ]
        },
        "patch": {
          "operationId": "ProductFilterConfigController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateProductFilterConfigDto"
                },
                "examples": {
                  "replaceItems": {
                    "summary": "Replace configured filters and order",
                    "value": {
                      "items": [
                        {
                          "attributeName": "Grade",
                          "sortOrder": 0,
                          "isActive": true
                        },
                        {
                          "attributeName": "Diameter",
                          "sortOrder": 1,
                          "isActive": true
                        }
                      ]
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filter configuration updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFilterConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update a product filter configuration",
          "tags": [
            "Product Filter Configs"
          ]
        },
        "delete": {
          "operationId": "ProductFilterConfigController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filter configuration deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFilterConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete a product filter configuration",
          "tags": [
            "Product Filter Configs"
          ]
        }
      },
      "/product-filter-configs/{id}/status": {
        "put": {
          "operationId": "ProductFilterConfigController_updateStatus",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Product filter configuration status updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/ProductFilterConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle product filter configuration active status",
          "tags": [
            "Product Filter Configs"
          ]
        }
      },
      "/search": {
        "get": {
          "description": "Requires `search`. Omit `type` for grouped suggestions: up to 3 categories, 3 brands, and 5 products, each with `items` and `total`. Use `type=products`, `type=categories`, or `type=brands` for See all results. Typed search accepts `page` and `limit` together. `type=products` also accepts `brandIds`, `categoryIds`, `customerBuyUnitIds`, `adSellUnitIds`, `variationFilters`, `sortBy`, and `sortOrder`. Page 1 of `type=products` includes `filters` in the GET /products/filters shape. For `X-Source: app`, only active categories, active brands, and active products in active categories are returned. Product `rate`, `mrp`, and `discountAmount` are null when no delivery pincode is resolved. `cached` is true when the response was served from cache.",
          "operationId": "SearchController_search",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": true,
              "in": "query",
              "description": "Required. Case-insensitive match. Every word must match. Categories and brands match name and description. Products match productName, shortDescription, description, brand name, category name, and active non-removed variant option values.",
              "schema": {
                "example": "TMT 8mm",
                "type": "string"
              }
            },
            {
              "name": "type",
              "required": false,
              "in": "query",
              "description": "Omit for grouped suggestions. Use products, categories, or brands for paginated See all results.",
              "schema": {
                "example": "products",
                "type": "string",
                "enum": [
                  "products",
                  "categories",
                  "brands"
                ]
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "productName",
                "type": "string",
                "enum": [
                  "productName",
                  "categoryId",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "brandIds",
              "required": false,
              "in": "query",
              "description": "Used with type=products. Match products in any of these brands.",
              "schema": {
                "example": [
                  "22222222-2222-4222-8222-222222222222"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "categoryIds",
              "required": false,
              "in": "query",
              "description": "Used with type=products. Match products in any of these categories.",
              "schema": {
                "example": [
                  "11111111-1111-4111-8111-111111111111"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "adSellUnitIds",
              "required": false,
              "in": "query",
              "description": "Used with type=products. Match products with any of these AD sell units.",
              "schema": {
                "example": [
                  "44444444-4444-4444-8444-444444444444"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "customerBuyUnitIds",
              "required": false,
              "in": "query",
              "description": "Used with type=products. Match products with any of these customer buy units.",
              "schema": {
                "example": [
                  "33333333-3333-4333-8333-333333333333"
                ],
                "type": "array",
                "items": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  },
                  "format": "uuid"
                }
              }
            },
            {
              "name": "variationFilters",
              "required": false,
              "in": "query",
              "description": "Used with type=products. JSON array of `{ name, values }` variation filters.",
              "schema": {
                "example": "[{\"name\":\"Diameter\",\"values\":[\"12mm\",\"16mm\"]}]",
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "Grouped suggestions omit `type` and `meta`. Typed See all responses use `data.items` and include `meta` when `page` and `limit` are sent. Page 1 of `type=products` also includes `data.filters`.",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Search results fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "oneOf": [
                          {
                            "$ref": "#/components/schemas/SearchGroupedResponseDto"
                          },
                          {
                            "$ref": "#/components/schemas/SearchTypedResponseDto"
                          }
                        ]
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  },
                  "examples": {
                    "grouped": {
                      "summary": "Grouped suggestions while typing",
                      "description": "Omit `type`. Returns up to 3 categories, 3 brands, and 5 products. No `meta`.",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "Search results fetched successfully.",
                        "cached": false,
                        "data": {
                          "categories": {
                            "items": [
                              {
                                "id": "11111111-1111-4111-8111-111111111111",
                                "name": "TMT",
                                "description": "TMT bars, sold by size",
                                "isComingSoon": false,
                                "sortOrder": 0,
                                "images": [
                                  {
                                    "id": "c1111111-1111-4111-8111-111111111111",
                                    "categoryId": "11111111-1111-4111-8111-111111111111",
                                    "originalFileName": "tmt.jpg",
                                    "fileName": "categoryImage-1719000000000.jpg",
                                    "filePath": "https://cdn.example.com/category-images/categoryImage-1719000000000.jpg",
                                    "isActive": true,
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "productsCount": 12,
                                "isActive": true,
                                "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "createdAt": "2026-12-20T10:00:00.000Z",
                                "updatedAt": "2026-12-21T10:00:00.000Z"
                              },
                              {
                                "id": "11111111-1111-4111-8111-111111111112",
                                "name": "Cement",
                                "description": "Cement bags and bulk cement",
                                "isComingSoon": true,
                                "sortOrder": 1,
                                "images": [
                                  {
                                    "id": "c1111111-1111-4111-8111-111111111112",
                                    "categoryId": "11111111-1111-4111-8111-111111111112",
                                    "originalFileName": "cement.jpg",
                                    "fileName": "categoryImage-1719000000001.jpg",
                                    "filePath": "https://cdn.example.com/category-images/categoryImage-1719000000001.jpg",
                                    "isActive": true,
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "productsCount": 4,
                                "isActive": true,
                                "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "createdAt": "2026-12-20T10:00:00.000Z",
                                "updatedAt": "2026-12-21T10:00:00.000Z"
                              }
                            ],
                            "total": 2
                          },
                          "brands": {
                            "items": [
                              {
                                "id": "22222222-2222-4222-8222-222222222222",
                                "name": "Jumbo TMT",
                                "description": "Explore all products",
                                "sortOrder": 0,
                                "images": [
                                  {
                                    "id": "b2222222-2222-4222-8222-222222222222",
                                    "brandId": "22222222-2222-4222-8222-222222222222",
                                    "originalFileName": "logo.jpg",
                                    "fileName": "brandImage-1719000000000.jpg",
                                    "filePath": "https://cdn.example.com/brand-images/brandImage-1719000000000.jpg",
                                    "isActive": true,
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "productsCount": 8,
                                "isActive": true,
                                "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "createdAt": "2026-12-20T10:00:00.000Z",
                                "updatedAt": "2026-12-21T10:00:00.000Z"
                              }
                            ],
                            "total": 1
                          },
                          "products": {
                            "items": [
                              {
                                "id": "55555555-5555-4555-8555-555555555555",
                                "productName": "TMT Bar 12mm",
                                "categoryId": "11111111-1111-4111-8111-111111111111",
                                "category": {
                                  "id": "11111111-1111-4111-8111-111111111111",
                                  "name": "TMT"
                                },
                                "brandId": "22222222-2222-4222-8222-222222222222",
                                "brand": {
                                  "id": "22222222-2222-4222-8222-222222222222",
                                  "name": "Jumbo TMT"
                                },
                                "customerBuyUnitId": "33333333-3333-4333-8333-333333333333",
                                "customerBuyUnit": {
                                  "id": "33333333-3333-4333-8333-333333333333",
                                  "name": "Kg"
                                },
                                "adSellUnitId": "44444444-4444-4444-8444-444444444444",
                                "adSellUnit": {
                                  "id": "44444444-4444-4444-8444-444444444444",
                                  "name": "Ton"
                                },
                                "conversionRate": 1000,
                                "rate": 55000,
                                "mrp": 62000,
                                "discountAmount": 7000,
                                "description": "Full product description for catalog detail pages.",
                                "shortDescription": "High-grade TMT for construction.",
                                "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                                "images": [
                                  {
                                    "id": "d5555555-5555-4555-8555-555555555555",
                                    "productId": "55555555-5555-4555-8555-555555555555",
                                    "originalFileName": "tmt.jpg",
                                    "fileName": "productImage-1719000000000.jpg",
                                    "filePath": "https://cdn.example.com/product-images/productImage-1719000000000.jpg",
                                    "isActive": true,
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "featureHighlights": [
                                  {
                                    "id": "f5555555-5555-4555-8555-555555555555",
                                    "productId": "55555555-5555-4555-8555-555555555555",
                                    "icon": "https://cdn.example.com/product-feature-highlight-icons/featureHighlightIcon-1719000000000-0.png",
                                    "shortTitle": "Strong",
                                    "shortDescription": "High tensile strength",
                                    "sortOrder": 0,
                                    "isActive": true,
                                    "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                    "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "specHighlights": [
                                  {
                                    "id": "e5555555-5555-4555-8555-555555555555",
                                    "productId": "55555555-5555-4555-8555-555555555555",
                                    "label": "Brand",
                                    "value": "Jumbo TMT",
                                    "sortOrder": 0,
                                    "isActive": true,
                                    "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                    "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "optionsCount": 6,
                                "isActive": true,
                                "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "createdAt": "2026-12-20T10:00:00.000Z",
                                "updatedAt": "2026-12-21T10:00:00.000Z"
                              }
                            ],
                            "total": 12
                          }
                        }
                      }
                    },
                    "groupedWithoutPrices": {
                      "summary": "Grouped suggestions with prices hidden",
                      "description": "Same grouped payload when no delivery pincode is resolved. Product `rate`, `mrp`, and `discountAmount` are null.",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "Search results fetched successfully.",
                        "cached": false,
                        "data": {
                          "categories": {
                            "items": [
                              {
                                "id": "11111111-1111-4111-8111-111111111111",
                                "name": "TMT",
                                "description": "TMT bars, sold by size",
                                "isComingSoon": false,
                                "sortOrder": 0,
                                "images": [
                                  {
                                    "id": "c1111111-1111-4111-8111-111111111111",
                                    "categoryId": "11111111-1111-4111-8111-111111111111",
                                    "originalFileName": "tmt.jpg",
                                    "fileName": "categoryImage-1719000000000.jpg",
                                    "filePath": "https://cdn.example.com/category-images/categoryImage-1719000000000.jpg",
                                    "isActive": true,
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "productsCount": 12,
                                "isActive": true,
                                "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "createdAt": "2026-12-20T10:00:00.000Z",
                                "updatedAt": "2026-12-21T10:00:00.000Z"
                              }
                            ],
                            "total": 1
                          },
                          "brands": {
                            "items": [
                              {
                                "id": "22222222-2222-4222-8222-222222222222",
                                "name": "Jumbo TMT",
                                "description": "Explore all products",
                                "sortOrder": 0,
                                "images": [
                                  {
                                    "id": "b2222222-2222-4222-8222-222222222222",
                                    "brandId": "22222222-2222-4222-8222-222222222222",
                                    "originalFileName": "logo.jpg",
                                    "fileName": "brandImage-1719000000000.jpg",
                                    "filePath": "https://cdn.example.com/brand-images/brandImage-1719000000000.jpg",
                                    "isActive": true,
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "productsCount": 8,
                                "isActive": true,
                                "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "createdAt": "2026-12-20T10:00:00.000Z",
                                "updatedAt": "2026-12-21T10:00:00.000Z"
                              }
                            ],
                            "total": 1
                          },
                          "products": {
                            "items": [
                              {
                                "id": "55555555-5555-4555-8555-555555555555",
                                "productName": "TMT Bar 12mm",
                                "categoryId": "11111111-1111-4111-8111-111111111111",
                                "category": {
                                  "id": "11111111-1111-4111-8111-111111111111",
                                  "name": "TMT"
                                },
                                "brandId": "22222222-2222-4222-8222-222222222222",
                                "brand": {
                                  "id": "22222222-2222-4222-8222-222222222222",
                                  "name": "Jumbo TMT"
                                },
                                "customerBuyUnitId": "33333333-3333-4333-8333-333333333333",
                                "customerBuyUnit": {
                                  "id": "33333333-3333-4333-8333-333333333333",
                                  "name": "Kg"
                                },
                                "adSellUnitId": "44444444-4444-4444-8444-444444444444",
                                "adSellUnit": {
                                  "id": "44444444-4444-4444-8444-444444444444",
                                  "name": "Ton"
                                },
                                "conversionRate": 1000,
                                "rate": null,
                                "mrp": null,
                                "discountAmount": null,
                                "description": "Full product description for catalog detail pages.",
                                "shortDescription": "High-grade TMT for construction.",
                                "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                                "images": [
                                  {
                                    "id": "d5555555-5555-4555-8555-555555555555",
                                    "productId": "55555555-5555-4555-8555-555555555555",
                                    "originalFileName": "tmt.jpg",
                                    "fileName": "productImage-1719000000000.jpg",
                                    "filePath": "https://cdn.example.com/product-images/productImage-1719000000000.jpg",
                                    "isActive": true,
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "featureHighlights": [
                                  {
                                    "id": "f5555555-5555-4555-8555-555555555555",
                                    "productId": "55555555-5555-4555-8555-555555555555",
                                    "icon": "https://cdn.example.com/product-feature-highlight-icons/featureHighlightIcon-1719000000000-0.png",
                                    "shortTitle": "Strong",
                                    "shortDescription": "High tensile strength",
                                    "sortOrder": 0,
                                    "isActive": true,
                                    "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                    "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "specHighlights": [
                                  {
                                    "id": "e5555555-5555-4555-8555-555555555555",
                                    "productId": "55555555-5555-4555-8555-555555555555",
                                    "label": "Brand",
                                    "value": "Jumbo TMT",
                                    "sortOrder": 0,
                                    "isActive": true,
                                    "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                    "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                    "createdAt": "2026-12-20T10:00:00.000Z",
                                    "updatedAt": "2026-12-21T10:00:00.000Z"
                                  }
                                ],
                                "optionsCount": 6,
                                "isActive": true,
                                "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                "createdAt": "2026-12-20T10:00:00.000Z",
                                "updatedAt": "2026-12-21T10:00:00.000Z"
                              }
                            ],
                            "total": 12
                          }
                        }
                      }
                    },
                    "productsPage1": {
                      "summary": "See all products, page 1 with filters",
                      "description": "`type=products&page=1&limit=10`. Includes `meta` and `filters` in the GET /products/filters shape.",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "Search results fetched successfully.",
                        "cached": false,
                        "data": {
                          "items": [
                            {
                              "id": "55555555-5555-4555-8555-555555555555",
                              "productName": "TMT Bar 12mm",
                              "categoryId": "11111111-1111-4111-8111-111111111111",
                              "category": {
                                "id": "11111111-1111-4111-8111-111111111111",
                                "name": "TMT"
                              },
                              "brandId": "22222222-2222-4222-8222-222222222222",
                              "brand": {
                                "id": "22222222-2222-4222-8222-222222222222",
                                "name": "Jumbo TMT"
                              },
                              "customerBuyUnitId": "33333333-3333-4333-8333-333333333333",
                              "customerBuyUnit": {
                                "id": "33333333-3333-4333-8333-333333333333",
                                "name": "Kg"
                              },
                              "adSellUnitId": "44444444-4444-4444-8444-444444444444",
                              "adSellUnit": {
                                "id": "44444444-4444-4444-8444-444444444444",
                                "name": "Ton"
                              },
                              "conversionRate": 1000,
                              "rate": 55000,
                              "mrp": 62000,
                              "discountAmount": 7000,
                              "description": "Full product description for catalog detail pages.",
                              "shortDescription": "High-grade TMT for construction.",
                              "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                              "images": [
                                {
                                  "id": "d5555555-5555-4555-8555-555555555555",
                                  "productId": "55555555-5555-4555-8555-555555555555",
                                  "originalFileName": "tmt.jpg",
                                  "fileName": "productImage-1719000000000.jpg",
                                  "filePath": "https://cdn.example.com/product-images/productImage-1719000000000.jpg",
                                  "isActive": true,
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "featureHighlights": [
                                {
                                  "id": "f5555555-5555-4555-8555-555555555555",
                                  "productId": "55555555-5555-4555-8555-555555555555",
                                  "icon": "https://cdn.example.com/product-feature-highlight-icons/featureHighlightIcon-1719000000000-0.png",
                                  "shortTitle": "Strong",
                                  "shortDescription": "High tensile strength",
                                  "sortOrder": 0,
                                  "isActive": true,
                                  "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                  "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "specHighlights": [
                                {
                                  "id": "e5555555-5555-4555-8555-555555555555",
                                  "productId": "55555555-5555-4555-8555-555555555555",
                                  "label": "Brand",
                                  "value": "Jumbo TMT",
                                  "sortOrder": 0,
                                  "isActive": true,
                                  "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                  "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "optionsCount": 6,
                              "isActive": true,
                              "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "createdAt": "2026-12-20T10:00:00.000Z",
                              "updatedAt": "2026-12-21T10:00:00.000Z"
                            }
                          ],
                          "filters": {
                            "categories": [
                              {
                                "id": "11111111-1111-4111-8111-111111111111",
                                "name": "TMT"
                              }
                            ],
                            "brands": [
                              {
                                "id": "22222222-2222-4222-8222-222222222222",
                                "name": "Jumbo TMT"
                              }
                            ],
                            "products": [
                              {
                                "id": "55555555-5555-4555-8555-555555555555",
                                "name": "TMT Bar 12mm"
                              }
                            ],
                            "customerBuyUnits": [
                              {
                                "id": "33333333-3333-4333-8333-333333333333",
                                "name": "Kg"
                              }
                            ],
                            "adSellUnits": [
                              {
                                "id": "44444444-4444-4444-8444-444444444444",
                                "name": "Ton"
                              }
                            ],
                            "attributes": [
                              {
                                "name": "Diameter",
                                "values": [
                                  "8mm",
                                  "10mm",
                                  "12mm"
                                ]
                              }
                            ],
                            "appliedScope": "category"
                          }
                        },
                        "meta": {
                          "page": 1,
                          "limit": 10,
                          "total": 12,
                          "totalPages": 2
                        }
                      }
                    },
                    "productsPage2": {
                      "summary": "See all products, later page from cache",
                      "description": "`type=products&page=2&limit=10`. `filters` is omitted after page 1. `cached` is true.",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "Search results fetched successfully.",
                        "cached": true,
                        "data": {
                          "items": [
                            {
                              "id": "55555555-5555-4555-8555-555555555556",
                              "productName": "TMT Bar 16mm",
                              "categoryId": "11111111-1111-4111-8111-111111111111",
                              "category": {
                                "id": "11111111-1111-4111-8111-111111111111",
                                "name": "TMT"
                              },
                              "brandId": "22222222-2222-4222-8222-222222222222",
                              "brand": {
                                "id": "22222222-2222-4222-8222-222222222222",
                                "name": "Jumbo TMT"
                              },
                              "customerBuyUnitId": "33333333-3333-4333-8333-333333333333",
                              "customerBuyUnit": {
                                "id": "33333333-3333-4333-8333-333333333333",
                                "name": "Kg"
                              },
                              "adSellUnitId": "44444444-4444-4444-8444-444444444444",
                              "adSellUnit": {
                                "id": "44444444-4444-4444-8444-444444444444",
                                "name": "Ton"
                              },
                              "conversionRate": 1000,
                              "rate": 55000,
                              "mrp": 62000,
                              "discountAmount": 7000,
                              "description": "Full product description for catalog detail pages.",
                              "shortDescription": "High-grade TMT for construction.",
                              "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                              "images": [
                                {
                                  "id": "d5555555-5555-4555-8555-555555555555",
                                  "productId": "55555555-5555-4555-8555-555555555555",
                                  "originalFileName": "tmt.jpg",
                                  "fileName": "productImage-1719000000000.jpg",
                                  "filePath": "https://cdn.example.com/product-images/productImage-1719000000000.jpg",
                                  "isActive": true,
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "featureHighlights": [
                                {
                                  "id": "f5555555-5555-4555-8555-555555555555",
                                  "productId": "55555555-5555-4555-8555-555555555555",
                                  "icon": "https://cdn.example.com/product-feature-highlight-icons/featureHighlightIcon-1719000000000-0.png",
                                  "shortTitle": "Strong",
                                  "shortDescription": "High tensile strength",
                                  "sortOrder": 0,
                                  "isActive": true,
                                  "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                  "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "specHighlights": [
                                {
                                  "id": "e5555555-5555-4555-8555-555555555555",
                                  "productId": "55555555-5555-4555-8555-555555555555",
                                  "label": "Brand",
                                  "value": "Jumbo TMT",
                                  "sortOrder": 0,
                                  "isActive": true,
                                  "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                  "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "optionsCount": 6,
                              "isActive": true,
                              "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "createdAt": "2026-12-20T10:00:00.000Z",
                              "updatedAt": "2026-12-21T10:00:00.000Z"
                            }
                          ]
                        },
                        "meta": {
                          "page": 2,
                          "limit": 10,
                          "total": 12,
                          "totalPages": 2
                        }
                      }
                    },
                    "categories": {
                      "summary": "See all matching categories",
                      "description": "`type=categories&page=1&limit=10`. Includes coming-soon categories.",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "Search results fetched successfully.",
                        "cached": false,
                        "data": {
                          "items": [
                            {
                              "id": "11111111-1111-4111-8111-111111111111",
                              "name": "TMT",
                              "description": "TMT bars, sold by size",
                              "isComingSoon": false,
                              "sortOrder": 0,
                              "images": [
                                {
                                  "id": "c1111111-1111-4111-8111-111111111111",
                                  "categoryId": "11111111-1111-4111-8111-111111111111",
                                  "originalFileName": "tmt.jpg",
                                  "fileName": "categoryImage-1719000000000.jpg",
                                  "filePath": "https://cdn.example.com/category-images/categoryImage-1719000000000.jpg",
                                  "isActive": true,
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "productsCount": 12,
                              "isActive": true,
                              "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "createdAt": "2026-12-20T10:00:00.000Z",
                              "updatedAt": "2026-12-21T10:00:00.000Z"
                            },
                            {
                              "id": "11111111-1111-4111-8111-111111111112",
                              "name": "Cement",
                              "description": "Cement bags and bulk cement",
                              "isComingSoon": true,
                              "sortOrder": 1,
                              "images": [
                                {
                                  "id": "c1111111-1111-4111-8111-111111111112",
                                  "categoryId": "11111111-1111-4111-8111-111111111112",
                                  "originalFileName": "cement.jpg",
                                  "fileName": "categoryImage-1719000000001.jpg",
                                  "filePath": "https://cdn.example.com/category-images/categoryImage-1719000000001.jpg",
                                  "isActive": true,
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "productsCount": 4,
                              "isActive": true,
                              "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "createdAt": "2026-12-20T10:00:00.000Z",
                              "updatedAt": "2026-12-21T10:00:00.000Z"
                            }
                          ]
                        },
                        "meta": {
                          "page": 1,
                          "limit": 10,
                          "total": 2,
                          "totalPages": 1
                        }
                      }
                    },
                    "brands": {
                      "summary": "See all matching brands",
                      "description": "`type=brands&page=1&limit=10`.",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "Search results fetched successfully.",
                        "cached": false,
                        "data": {
                          "items": [
                            {
                              "id": "22222222-2222-4222-8222-222222222222",
                              "name": "Jumbo TMT",
                              "description": "Explore all products",
                              "sortOrder": 0,
                              "images": [
                                {
                                  "id": "b2222222-2222-4222-8222-222222222222",
                                  "brandId": "22222222-2222-4222-8222-222222222222",
                                  "originalFileName": "logo.jpg",
                                  "fileName": "brandImage-1719000000000.jpg",
                                  "filePath": "https://cdn.example.com/brand-images/brandImage-1719000000000.jpg",
                                  "isActive": true,
                                  "createdAt": "2026-12-20T10:00:00.000Z",
                                  "updatedAt": "2026-12-21T10:00:00.000Z"
                                }
                              ],
                              "productsCount": 8,
                              "isActive": true,
                              "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                              "createdAt": "2026-12-20T10:00:00.000Z",
                              "updatedAt": "2026-12-21T10:00:00.000Z"
                            }
                          ]
                        },
                        "meta": {
                          "page": 1,
                          "limit": 10,
                          "total": 1,
                          "totalPages": 1
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Global search",
          "tags": [
            "Search"
          ]
        }
      },
      "/app-versions/check": {
        "get": {
          "description": "Public. Evaluates `X-Platform` and `X-Version` with precedence MAINTENANCE > FORCE_UPDATE > OPTIONAL_UPDATE > OK. `X-Platform: web` always returns OK. Responds with `Cache-Control: no-cache`, `Vary: X-Platform, X-Version`, and an ETag built from decision fields excluding `serverTime`. Revalidate with `If-None-Match`; a match returns 304. Rate limited per client; excess requests return 429 with `Retry-After`. Other endpoints called with `X-Source: app` return 503 with `data.reasonCode = APP_MAINTENANCE` or 426 with `data.reasonCode = APP_FORCE_UPDATE`, carrying these same fields in `data` (see `AppVersionBlockResponseDto`).",
          "operationId": "AppVersionCheckController_check",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "headers": {
                "Cache-Control": {
                  "description": "Always `no-cache` so the app revalidates on every call.",
                  "schema": {
                    "type": "string",
                    "example": "no-cache"
                  }
                },
                "Vary": {
                  "description": "Decision depends on `X-Platform` and `X-Version`.",
                  "schema": {
                    "type": "string",
                    "example": "X-Platform, X-Version"
                  }
                },
                "ETag": {
                  "description": "Hash of the decision fields. `serverTime` is excluded so the tag stays stable.",
                  "schema": {
                    "type": "string"
                  }
                }
              },
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App version checked successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppVersionCheckResponseDto"
                      }
                    }
                  },
                  "examples": {
                    "ok": {
                      "summary": "Up to date",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "App version checked successfully.",
                        "data": {
                          "status": "OK",
                          "latestVersion": "1.2.0",
                          "minSupportedVersion": "1.0.0",
                          "updateType": "OPTIONAL",
                          "storeUrl": "https://play.google.com/store/apps/details?id=com.jumbo.ecom",
                          "title": null,
                          "message": null,
                          "badgeLabel": null,
                          "primaryButtonLabel": null,
                          "secondaryButtonLabel": null,
                          "retryButtonLabel": null,
                          "releaseNotes": null,
                          "reminderIntervalHours": null,
                          "storeErrorMessage": null,
                          "maintenanceEndsAt": null,
                          "maintenanceEndLabel": null,
                          "maintenanceNotice": null,
                          "profileUpdate": null,
                          "serverTime": "2026-12-29T10:00:00.000Z"
                        }
                      }
                    },
                    "optionalUpdate": {
                      "summary": "Optional update",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "App version checked successfully.",
                        "data": {
                          "status": "OPTIONAL_UPDATE",
                          "latestVersion": "1.2.0",
                          "minSupportedVersion": "1.0.0",
                          "updateType": "OPTIONAL",
                          "storeUrl": "https://play.google.com/store/apps/details?id=com.jumbo.ecom",
                          "title": "New Update Available",
                          "message": "A new version of Jumbo Ecom is ready with important updates and improvements.",
                          "badgeLabel": "NEW VERSION",
                          "primaryButtonLabel": "Update Now",
                          "secondaryButtonLabel": "Remind Me Later",
                          "retryButtonLabel": null,
                          "releaseNotes": "Faster checkout and bug fixes.",
                          "reminderIntervalHours": 24,
                          "storeErrorMessage": "Unable to open the store. Please try again later.",
                          "maintenanceEndsAt": null,
                          "maintenanceEndLabel": null,
                          "maintenanceNotice": null,
                          "profileUpdate": {
                            "title": "Update Available",
                            "message": "Enjoy a more seamless shopping experience",
                            "badgeLabel": "NEW"
                          },
                          "serverTime": "2026-12-29T10:00:00.000Z"
                        }
                      }
                    },
                    "forceUpdate": {
                      "summary": "Required update",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "App version checked successfully.",
                        "data": {
                          "status": "FORCE_UPDATE",
                          "latestVersion": "1.2.0",
                          "minSupportedVersion": "1.0.0",
                          "updateType": "FORCE",
                          "storeUrl": "https://play.google.com/store/apps/details?id=com.jumbo.ecom",
                          "title": "Update Required",
                          "message": "A new version of Jumbo Ecom is ready with important updates and improvements. Please update now to continue.",
                          "badgeLabel": "REQUIRED UPDATE",
                          "primaryButtonLabel": "Update Now",
                          "secondaryButtonLabel": null,
                          "retryButtonLabel": null,
                          "releaseNotes": null,
                          "reminderIntervalHours": null,
                          "storeErrorMessage": "Unable to open the store. Please try again later.",
                          "maintenanceEndsAt": null,
                          "maintenanceEndLabel": null,
                          "maintenanceNotice": null,
                          "profileUpdate": null,
                          "serverTime": "2026-12-29T10:00:00.000Z"
                        }
                      }
                    },
                    "maintenance": {
                      "summary": "Maintenance",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "App version checked successfully.",
                        "data": {
                          "status": "MAINTENANCE",
                          "latestVersion": "1.2.0",
                          "minSupportedVersion": "1.0.0",
                          "updateType": "OPTIONAL",
                          "storeUrl": "https://play.google.com/store/apps/details?id=com.jumbo.ecom",
                          "title": "We'll Be Back Soon",
                          "message": "Jumbo Ecom is currently undergoing scheduled maintenance to serve you better. Thank you for your patience.",
                          "badgeLabel": null,
                          "primaryButtonLabel": null,
                          "secondaryButtonLabel": "Close App",
                          "retryButtonLabel": "Try Again",
                          "releaseNotes": null,
                          "reminderIntervalHours": null,
                          "storeErrorMessage": null,
                          "maintenanceEndsAt": "2026-12-29T12:00:00.000Z",
                          "maintenanceEndLabel": "Expected back by",
                          "maintenanceNotice": null,
                          "profileUpdate": null,
                          "serverTime": "2026-12-29T10:00:00.000Z"
                        }
                      }
                    },
                    "upcomingMaintenance": {
                      "summary": "Up to date with upcoming maintenance notice",
                      "value": {
                        "statusCode": 200,
                        "status": true,
                        "message": "App version checked successfully.",
                        "data": {
                          "status": "OK",
                          "latestVersion": "1.2.0",
                          "minSupportedVersion": "1.0.0",
                          "updateType": "OPTIONAL",
                          "storeUrl": "https://play.google.com/store/apps/details?id=com.jumbo.ecom",
                          "title": null,
                          "message": null,
                          "badgeLabel": null,
                          "primaryButtonLabel": null,
                          "secondaryButtonLabel": null,
                          "retryButtonLabel": null,
                          "releaseNotes": null,
                          "reminderIntervalHours": null,
                          "storeErrorMessage": null,
                          "maintenanceEndsAt": null,
                          "maintenanceEndLabel": null,
                          "maintenanceNotice": {
                            "message": "Scheduled maintenance tonight from 2:00 AM to 4:00 AM IST.",
                            "startsAt": "2026-12-29T20:30:00.000Z",
                            "endsAt": "2026-12-29T22:30:00.000Z"
                          },
                          "profileUpdate": null,
                          "serverTime": "2026-12-29T10:00:00.000Z"
                        }
                      }
                    }
                  }
                }
              },
              "description": ""
            },
            "304": {
              "description": "Decision fields are unchanged. Use the standard `Date` header to correct the device clock."
            },
            "429": {
              "description": "Per-client rate limit exceeded. Includes `Retry-After` and `data.retryAfterSeconds`."
            }
          },
          "summary": "Check app version and maintenance status",
          "tags": [
            "App Versions"
          ]
        }
      },
      "/app-versions": {
        "post": {
          "description": "`version` must be unique per platform and at least the platform `minSupportedVersion`. Created INACTIVE unless `activateOnSave` is true.",
          "operationId": "AppVersionController_create",
          "parameters": [
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/CreateAppVersionDto"
                },
                "examples": {
                  "optional": {
                    "summary": "Optional Android release",
                    "value": {
                      "platform": "android",
                      "version": "1.2.0",
                      "buildNumber": 12,
                      "updateType": "OPTIONAL",
                      "title": "New Update Available",
                      "message": "A new version of Jumbo Ecom is ready with important updates and improvements.",
                      "badgeLabel": "NEW VERSION",
                      "primaryButtonLabel": "Update Now",
                      "secondaryButtonLabel": "Remind Me Later",
                      "releaseNotes": "Faster checkout and bug fixes.",
                      "releasedAt": "2026-12-29T10:00:00.000Z"
                    }
                  },
                  "forceAndActivate": {
                    "summary": "Forced iOS release activated on save",
                    "value": {
                      "platform": "ios",
                      "version": "1.3.0",
                      "buildNumber": 13,
                      "updateType": "FORCE",
                      "title": "Update Required",
                      "message": "A new version of Jumbo Ecom is ready with important updates and improvements. Please update now to continue.",
                      "badgeLabel": "REQUIRED UPDATE",
                      "primaryButtonLabel": "Update Now",
                      "releaseNotes": "Security fixes.",
                      "activateOnSave": true
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "201": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 201
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App version created successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppVersionResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Create an app version",
          "tags": [
            "App Versions"
          ]
        },
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`, `platform`, `status`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. `search` matches version, title, message, and releaseNotes. `cached` is true when the list was served from cache.",
          "operationId": "AppVersionController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across version, title, message, and releaseNotes.",
              "schema": {
                "example": "1.2",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "description": "`version` is sorted numerically by major, minor, and patch.",
              "schema": {
                "example": "createdAt",
                "type": "string",
                "enum": [
                  "platform",
                  "version",
                  "buildNumber",
                  "updateType",
                  "status",
                  "releasedAt",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "platform",
              "required": false,
              "in": "query",
              "schema": {
                "example": "android",
                "type": "string",
                "enum": [
                  "android",
                  "ios"
                ]
              }
            },
            {
              "name": "status",
              "required": false,
              "in": "query",
              "schema": {
                "example": "ACTIVE",
                "type": "string",
                "enum": [
                  "ACTIVE",
                  "INACTIVE"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App versions fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/AppVersionResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List app versions",
          "tags": [
            "App Versions"
          ]
        }
      },
      "/app-versions/{id}": {
        "get": {
          "operationId": "AppVersionController_findById",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App version fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppVersionResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get an app version by id",
          "tags": [
            "App Versions"
          ]
        },
        "put": {
          "operationId": "AppVersionController_updatePut",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ReplaceAppVersionDto"
                },
                "examples": {
                  "replace": {
                    "summary": "Replace release",
                    "value": {
                      "version": "1.2.0",
                      "buildNumber": 12,
                      "updateType": "OPTIONAL",
                      "title": "New Update Available",
                      "message": "A new version of Jumbo Ecom is ready with important updates and improvements.",
                      "badgeLabel": "NEW VERSION",
                      "primaryButtonLabel": "Update Now",
                      "secondaryButtonLabel": "Remind Me Later",
                      "releaseNotes": "Faster checkout and bug fixes.",
                      "releasedAt": "2026-12-29T10:00:00.000Z"
                    }
                  },
                  "replaceAndActivate": {
                    "summary": "Replace and activate release",
                    "value": {
                      "version": "1.3.0",
                      "buildNumber": 13,
                      "updateType": "FORCE",
                      "title": "Update Required",
                      "message": "A new version of Jumbo Ecom is ready with important updates and improvements. Please update now to continue.",
                      "badgeLabel": "REQUIRED UPDATE",
                      "primaryButtonLabel": "Update Now",
                      "releaseNotes": "Security fixes.",
                      "activateOnSave": true
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App version updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppVersionResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace an app version",
          "tags": [
            "App Versions"
          ]
        },
        "patch": {
          "operationId": "AppVersionController_updatePatch",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateAppVersionDto"
                },
                "examples": {
                  "patchCopy": {
                    "summary": "Patch update copy",
                    "value": {
                      "title": "Fresh Update",
                      "message": "Update for a faster checkout."
                    }
                  },
                  "patchForce": {
                    "summary": "Make the release mandatory",
                    "value": {
                      "updateType": "FORCE",
                      "title": "Update Required",
                      "badgeLabel": "REQUIRED UPDATE",
                      "secondaryButtonLabel": null
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App version updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppVersionResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update an app version",
          "tags": [
            "App Versions"
          ]
        },
        "delete": {
          "description": "Returns 409 when the release is ACTIVE.",
          "operationId": "AppVersionController_remove",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App version deleted successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppVersionResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Soft-delete an inactive app version",
          "tags": [
            "App Versions"
          ]
        }
      },
      "/app-versions/{id}/activate": {
        "put": {
          "description": "Makes this release ACTIVE and deactivates the previously active release of the same platform in one transaction.",
          "operationId": "AppVersionController_activate",
          "parameters": [
            {
              "name": "id",
              "required": true,
              "in": "path",
              "schema": {
                "type": "string"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App version activated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppVersionResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Activate or roll back to an app version",
          "tags": [
            "App Versions"
          ]
        }
      },
      "/app-platform-configs": {
        "get": {
          "description": "Query: `page`, `limit`, `search`, `isActive`, `sortBy`, `sortOrder`. Omit `page` and `limit` to return every match without `meta`. Send both to paginate. `search` matches platform, storeUrl, and minSupportedVersion. Each row includes the live `maintenanceState`.",
          "operationId": "AppPlatformConfigController_list",
          "parameters": [
            {
              "name": "page",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "example": 1,
                "type": "number"
              }
            },
            {
              "name": "limit",
              "required": false,
              "in": "query",
              "schema": {
                "minimum": 1,
                "maximum": 100,
                "example": 10,
                "type": "number"
              }
            },
            {
              "name": "isActive",
              "required": false,
              "in": "query",
              "schema": {
                "example": true,
                "type": "boolean"
              }
            },
            {
              "name": "sortOrder",
              "required": false,
              "in": "query",
              "schema": {
                "example": "DESC",
                "type": "string",
                "enum": [
                  "ASC",
                  "DESC"
                ]
              }
            },
            {
              "name": "search",
              "required": false,
              "in": "query",
              "description": "Case-insensitive match across platform, storeUrl, and minSupportedVersion.",
              "schema": {
                "example": "android",
                "type": "string"
              }
            },
            {
              "name": "sortBy",
              "required": false,
              "in": "query",
              "schema": {
                "example": "platform",
                "type": "string",
                "enum": [
                  "platform",
                  "isMaintenanceMode",
                  "maintenanceStartAt",
                  "isActive",
                  "createdAt",
                  "updatedAt"
                ]
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App platform configs fetched successfully."
                      },
                      "cached": {
                        "type": "boolean",
                        "example": false
                      },
                      "data": {
                        "type": "array",
                        "items": {
                          "$ref": "#/components/schemas/AppPlatformConfigResponseDto"
                        }
                      },
                      "meta": {
                        "$ref": "#/components/schemas/PaginationMetaDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "List app platform configs",
          "tags": [
            "App Platform Configs"
          ]
        }
      },
      "/app-platform-configs/{platform}": {
        "get": {
          "operationId": "AppPlatformConfigController_findByPlatform",
          "parameters": [
            {
              "name": "platform",
              "required": true,
              "in": "path",
              "schema": {
                "enum": [
                  "android",
                  "ios"
                ],
                "type": "string",
                "example": "android"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App platform config fetched successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppPlatformConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Get an app platform config",
          "tags": [
            "App Platform Configs"
          ]
        },
        "put": {
          "description": "Omitted optional fields keep their current values.",
          "operationId": "AppPlatformConfigController_updatePut",
          "parameters": [
            {
              "name": "platform",
              "required": true,
              "in": "path",
              "schema": {
                "enum": [
                  "android",
                  "ios"
                ],
                "type": "string",
                "example": "android"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ReplaceAppPlatformConfigDto"
                },
                "examples": {
                  "replace": {
                    "summary": "Replace Android platform config",
                    "value": {
                      "storeUrl": "https://play.google.com/store/apps/details?id=com.jumbo.ecom",
                      "minSupportedVersion": "1.0.0",
                      "optionalReminderIntervalHours": 24,
                      "isMaintenanceMode": false,
                      "maintenanceTitle": "We'll Be Back Soon",
                      "maintenanceMessage": "Jumbo Ecom is currently undergoing scheduled maintenance to serve you better. Thank you for your patience.",
                      "maintenanceStartAt": null,
                      "maintenanceEndAt": null
                    }
                  },
                  "replaceIos": {
                    "summary": "Replace iOS platform config",
                    "value": {
                      "storeUrl": "https://apps.apple.com/in/app/jumbo-ecom/id1234567890",
                      "minSupportedVersion": "1.0.0",
                      "optionalReminderIntervalHours": 24,
                      "isMaintenanceMode": false,
                      "maintenanceTitle": "We'll Be Back Soon",
                      "maintenanceMessage": "Jumbo Ecom is currently undergoing scheduled maintenance to serve you better. Thank you for your patience.",
                      "maintenanceStartAt": null,
                      "maintenanceEndAt": null
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App platform config updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppPlatformConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Replace an app platform config",
          "tags": [
            "App Platform Configs"
          ]
        },
        "patch": {
          "operationId": "AppPlatformConfigController_updatePatch",
          "parameters": [
            {
              "name": "platform",
              "required": true,
              "in": "path",
              "schema": {
                "enum": [
                  "android",
                  "ios"
                ],
                "type": "string",
                "example": "android"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/UpdateAppPlatformConfigDto"
                },
                "examples": {
                  "raiseMinimum": {
                    "summary": "Raise minimum supported version",
                    "value": {
                      "minSupportedVersion": "1.1.0"
                    }
                  },
                  "scheduleMaintenance": {
                    "summary": "Schedule maintenance",
                    "value": {
                      "maintenanceStartAt": "2026-12-30T02:00:00+05:30",
                      "maintenanceEndAt": "2026-12-30T04:00:00+05:30",
                      "maintenanceNoticeMessage": "Scheduled maintenance tonight from 2:00 AM to 4:00 AM IST."
                    }
                  },
                  "clearSchedule": {
                    "summary": "Clear maintenance schedule",
                    "value": {
                      "maintenanceStartAt": null,
                      "maintenanceEndAt": null,
                      "maintenanceNoticeMessage": null
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "App platform config updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppPlatformConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Partially update an app platform config",
          "tags": [
            "App Platform Configs"
          ]
        }
      },
      "/app-platform-configs/{platform}/maintenance": {
        "put": {
          "operationId": "AppPlatformConfigController_toggleMaintenance",
          "parameters": [
            {
              "name": "platform",
              "required": true,
              "in": "path",
              "schema": {
                "enum": [
                  "android",
                  "ios"
                ],
                "type": "string",
                "example": "android"
              }
            },
            {
              "name": "X-Source",
              "in": "header",
              "required": true,
              "description": "Origin of the request such as admin, app, or website.",
              "schema": {
                "type": "string",
                "enum": [
                  "admin",
                  "app",
                  "website"
                ],
                "example": "admin"
              }
            },
            {
              "name": "X-Version",
              "in": "header",
              "required": true,
              "description": "Client app version such as 1.0.0.",
              "schema": {
                "type": "string",
                "example": "1.0.0"
              }
            },
            {
              "name": "X-Platform",
              "in": "header",
              "required": true,
              "description": "Client platform such as android, ios, or web.",
              "schema": {
                "type": "string",
                "enum": [
                  "android",
                  "ios",
                  "web"
                ],
                "example": "android"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "",
              "content": {
                "application/json": {
                  "schema": {
                    "properties": {
                      "statusCode": {
                        "type": "number",
                        "example": 200
                      },
                      "status": {
                        "type": "boolean",
                        "example": true
                      },
                      "message": {
                        "type": "string",
                        "example": "Maintenance mode updated successfully."
                      },
                      "data": {
                        "$ref": "#/components/schemas/AppPlatformConfigResponseDto"
                      }
                    }
                  }
                }
              }
            }
          },
          "security": [
            {
              "bearer": []
            }
          ],
          "summary": "Toggle maintenance mode for a platform",
          "tags": [
            "App Platform Configs"
          ]
        }
      }
    },
    "info": {
      "title": "Jumbo Ecom Backend API",
      "description": "Jumbo Ecom Backend API. A successful login, verify-otp, or verify-mpin response authorizes this page with the access token. Logout removes it. GET /app-versions/check is public, revalidates with Cache-Control: no-cache and a stable ETag, and is rate limited (429 + Retry-After). Requests with X-Source: app may receive 503 (data.reasonCode APP_MAINTENANCE, with Retry-After) or 426 (data.reasonCode APP_FORCE_UPDATE); data follows AppVersionBlockResponseDto.",
      "version": "1.0",
      "contact": {}
    },
    "tags": [],
    "servers": [],
    "components": {
      "securitySchemes": {
        "bearer": {
          "scheme": "bearer",
          "bearerFormat": "JWT",
          "type": "http",
          "in": "header"
        }
      },
      "schemas": {
        "AuditLogResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "actorId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "action": {
              "type": "string",
              "enum": [
                "CREATE",
                "UPDATE",
                "DELETE",
                "STATUS"
              ],
              "example": "UPDATE"
            },
            "resource": {
              "type": "string",
              "example": "brands"
            },
            "resourceId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "source": {
              "type": "string",
              "example": "admin"
            },
            "platform": {
              "type": "string",
              "example": "web"
            },
            "ipAddress": {
              "type": "string",
              "nullable": true,
              "example": "127.0.0.1"
            },
            "summary": {
              "type": "string",
              "example": "Brand updated"
            },
            "before": {
              "type": "object",
              "nullable": true,
              "additionalProperties": true,
              "example": {
                "name": "Old Name"
              }
            },
            "after": {
              "type": "object",
              "nullable": true,
              "additionalProperties": true,
              "example": {
                "name": "New Name"
              }
            },
            "meta": {
              "type": "object",
              "nullable": true,
              "additionalProperties": true,
              "example": null
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "actorId",
            "action",
            "resource",
            "resourceId",
            "source",
            "platform",
            "ipAddress",
            "summary",
            "before",
            "after",
            "meta",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "PaginationMetaDto": {
          "type": "object",
          "properties": {
            "page": {
              "type": "number",
              "example": 1
            },
            "limit": {
              "type": "number",
              "example": 10
            },
            "total": {
              "type": "number",
              "example": 100
            },
            "totalPages": {
              "type": "number",
              "example": 10
            }
          },
          "required": [
            "page",
            "limit",
            "total",
            "totalPages"
          ]
        },
        "UserResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Platform Admin"
            },
            "contactNo": {
              "type": "string",
              "example": "9876543210"
            },
            "email": {
              "type": "string",
              "example": "admin@example.com",
              "nullable": true
            },
            "roleId": {
              "type": "string",
              "format": "uuid",
              "nullable": true,
              "example": "11111111-1111-1111-1111-111111111111"
            },
            "locationPincode": {
              "type": "string",
              "example": "400001",
              "nullable": true
            },
            "gstNo": {
              "type": "string",
              "example": "27AAPFU0939F1ZV",
              "nullable": true
            },
            "gstBusinessName": {
              "type": "string",
              "example": "Jumbo Steel Traders",
              "nullable": true
            },
            "gstRegisteredAddress": {
              "type": "string",
              "example": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093",
              "nullable": true
            },
            "profileImage": {
              "type": "string",
              "example": "https://cdn.example.com/user-profile-images/userProfile-1719000000000-0.jpg",
              "description": "Public URL of the uploaded profile image, or null when none is set.",
              "nullable": true
            },
            "isProfileComplete": {
              "type": "boolean",
              "example": false,
              "description": "True when name is non-empty."
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "name",
            "contactNo",
            "email",
            "roleId",
            "locationPincode",
            "gstNo",
            "gstBusinessName",
            "gstRegisteredAddress",
            "profileImage",
            "isProfileComplete",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "AuthTokenResponseDto": {
          "type": "object",
          "properties": {
            "accessToken": {
              "type": "string"
            },
            "refreshToken": {
              "type": "string"
            },
            "expiresIn": {
              "type": "number",
              "example": 86400
            }
          },
          "required": [
            "accessToken",
            "refreshToken",
            "expiresIn"
          ]
        },
        "RoleResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Platform Admin"
            },
            "slug": {
              "type": "string",
              "example": "platform-admin"
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "name",
            "slug",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "UserAddressResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "userId": {
              "type": "string",
              "format": "uuid"
            },
            "address": {
              "type": "string",
              "example": "221B Baker Street, Near City Mall"
            },
            "pincode": {
              "type": "string",
              "example": "400001"
            },
            "city": {
              "type": "string",
              "example": "Mumbai"
            },
            "state": {
              "type": "string",
              "example": "Maharashtra"
            },
            "country": {
              "type": "string",
              "example": "India"
            },
            "receiverName": {
              "type": "string",
              "example": "Rahul Sharma"
            },
            "receiverContact": {
              "type": "string",
              "example": "9876543210"
            },
            "addressType": {
              "type": "string",
              "enum": [
                "HOME",
                "WORK",
                "SITE",
                "OTHER"
              ],
              "example": "HOME"
            },
            "addressName": {
              "type": "string",
              "example": "Home"
            },
            "gstNumber": {
              "type": "string",
              "nullable": true,
              "example": "27AAPFU0939F1ZV"
            },
            "isDefault": {
              "type": "boolean",
              "example": false
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "userId",
            "address",
            "pincode",
            "city",
            "state",
            "country",
            "receiverName",
            "receiverContact",
            "addressType",
            "addressName",
            "gstNumber",
            "isDefault",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "AuthProfileResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Platform Admin"
            },
            "contactNo": {
              "type": "string",
              "example": "9876543210"
            },
            "role": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RoleResponseDto"
                }
              ]
            },
            "locationPincode": {
              "type": "string",
              "example": "400001",
              "nullable": true
            },
            "gstNo": {
              "type": "string",
              "example": "27AAPFU0939F1ZV",
              "nullable": true
            },
            "gstBusinessName": {
              "type": "string",
              "example": "Jumbo Steel Traders",
              "nullable": true
            },
            "gstRegisteredAddress": {
              "type": "string",
              "example": "12 MIDC Industrial Area, Andheri East, Mumbai, Maharashtra 400093",
              "nullable": true
            },
            "profileImage": {
              "type": "string",
              "example": "https://cdn.example.com/user-profile-images/userProfile-1719000000000-0.jpg",
              "description": "Public URL of the uploaded profile image, or null when none is set.",
              "nullable": true
            },
            "defaultAddress": {
              "nullable": true,
              "description": "The user address marked as default, or null when none is set.",
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/UserAddressResponseDto"
                }
              ]
            },
            "isProfileComplete": {
              "type": "boolean",
              "example": false,
              "description": "True when name is non-empty."
            },
            "cartItemCount": {
              "type": "number",
              "example": 3,
              "description": "Sum of quantities in the signed-in user cart, including unavailable lines. 0 when the cart is empty."
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "name",
            "contactNo",
            "role",
            "locationPincode",
            "gstNo",
            "gstBusinessName",
            "gstRegisteredAddress",
            "profileImage",
            "defaultAddress",
            "isProfileComplete",
            "cartItemCount",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "RefreshTokenDto": {
          "type": "object",
          "properties": {
            "refreshToken": {
              "type": "string"
            }
          },
          "required": [
            "refreshToken"
          ]
        },
        "LoginDto": {
          "type": "object",
          "properties": {
            "identifier": {
              "type": "string",
              "example": "admin@example.com",
              "description": "Email address or mobile number"
            },
            "password": {
              "type": "string",
              "minLength": 8,
              "example": "Password@123"
            }
          },
          "required": [
            "identifier",
            "password"
          ]
        },
        "ForgotPasswordDto": {
          "type": "object",
          "properties": {
            "email": {
              "type": "string",
              "description": "Email address for password reset",
              "example": "admin@example.com"
            }
          },
          "required": [
            "email"
          ]
        },
        "ResetPasswordDto": {
          "type": "object",
          "properties": {
            "token": {
              "type": "string",
              "description": "The reset token received via email / cache",
              "example": "secure-reset-token"
            },
            "newPassword": {
              "type": "string",
              "description": "The new password for the user account",
              "example": "Password@123",
              "minLength": 8,
              "maxLength": 20
            }
          },
          "required": [
            "token",
            "newPassword"
          ]
        },
        "ChangePasswordDto": {
          "type": "object",
          "properties": {
            "currentPassword": {
              "type": "string",
              "description": "Current password",
              "example": "Password@123",
              "minLength": 8,
              "maxLength": 20
            },
            "newPassword": {
              "type": "string",
              "description": "New password",
              "example": "Password@456",
              "minLength": 8,
              "maxLength": 20
            }
          },
          "required": [
            "currentPassword",
            "newPassword"
          ]
        },
        "SendOtpResponseDto": {
          "type": "object",
          "properties": {
            "sent": {
              "type": "boolean",
              "example": true
            }
          },
          "required": [
            "sent"
          ]
        },
        "SendOtpDto": {
          "type": "object",
          "properties": {
            "contactNo": {
              "type": "string",
              "example": "9876543210"
            }
          },
          "required": [
            "contactNo"
          ]
        },
        "VerifyOtpDto": {
          "type": "object",
          "properties": {
            "contactNo": {
              "type": "string",
              "example": "9876543210"
            },
            "otp": {
              "type": "string",
              "example": "013535"
            }
          },
          "required": [
            "contactNo",
            "otp"
          ]
        },
        "UserMpinResponseDto": {
          "type": "object",
          "properties": {
            "mpin": {
              "type": "string",
              "nullable": true
            }
          },
          "required": [
            "mpin"
          ]
        },
        "VerifyMpinDto": {
          "type": "object",
          "properties": {
            "contactNo": {
              "type": "string",
              "example": "9876543210"
            },
            "mpin": {
              "type": "string",
              "example": "1234"
            }
          },
          "required": [
            "contactNo",
            "mpin"
          ]
        },
        "RelatedNameDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Steel"
            }
          },
          "required": [
            "id",
            "name"
          ]
        },
        "LeadUserSummaryResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Rahul Sharma"
            },
            "contactNo": {
              "type": "string",
              "example": "9876543210"
            },
            "email": {
              "type": "string",
              "example": "rahul@example.com",
              "nullable": true
            },
            "roleId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "role": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "isProfileComplete": {
              "type": "boolean",
              "example": false,
              "description": "True when name is non-empty."
            }
          },
          "required": [
            "id",
            "name",
            "contactNo",
            "email",
            "roleId",
            "role",
            "isProfileComplete"
          ]
        },
        "LeadOrderResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "leadId": {
              "type": "string",
              "format": "uuid"
            },
            "orderId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "parentLeadOrderId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "status": {
              "type": "string",
              "enum": [
                "checkout",
                "requested",
                "accepted",
                "completed"
              ],
              "example": "checkout"
            },
            "transferredAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "leadId",
            "orderId",
            "parentLeadOrderId",
            "status",
            "transferredAt",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "LeadTimelineResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "leadId": {
              "type": "string",
              "format": "uuid"
            },
            "eventType": {
              "type": "string",
              "enum": [
                "user-created",
                "login",
                "profile-updated",
                "address-selection",
                "session-close",
                "add-to-cart",
                "checkout",
                "order-requested",
                "order-accepted",
                "order-completed",
                "transfer"
              ],
              "example": "login"
            },
            "message": {
              "type": "string",
              "example": "OTP verified; lead status set to login."
            },
            "meta": {
              "type": "object",
              "nullable": true,
              "additionalProperties": true,
              "example": null
            },
            "occurredAt": {
              "type": "string",
              "format": "date-time"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "leadId",
            "eventType",
            "message",
            "meta",
            "occurredAt",
            "createdAt"
          ]
        },
        "LeadResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "userId": {
              "type": "string",
              "format": "uuid"
            },
            "user": {
              "$ref": "#/components/schemas/LeadUserSummaryResponseDto"
            },
            "status": {
              "type": "string",
              "enum": [
                "registered",
                "login",
                "profile-updated",
                "address-selection",
                "add-to-cart",
                "checkout",
                "completed"
              ],
              "example": "login"
            },
            "lastEventAt": {
              "type": "string",
              "format": "date-time"
            },
            "completedAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true
            },
            "orders": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/LeadOrderResponseDto"
              }
            },
            "timeline": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/LeadTimelineResponseDto"
              }
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "userId",
            "user",
            "status",
            "lastEventAt",
            "completedAt",
            "orders",
            "timeline",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "CreateUserAddressDto": {
          "type": "object",
          "properties": {
            "address": {
              "type": "string",
              "example": "221B Baker Street, Near City Mall",
              "description": "Full delivery address."
            },
            "pincode": {
              "type": "string",
              "example": "400001"
            },
            "city": {
              "type": "string",
              "example": "Mumbai",
              "maxLength": 100
            },
            "state": {
              "type": "string",
              "example": "Maharashtra",
              "maxLength": 100
            },
            "country": {
              "type": "string",
              "example": "India",
              "maxLength": 100
            },
            "receiverName": {
              "type": "string",
              "example": "Rahul Sharma",
              "maxLength": 255
            },
            "receiverContact": {
              "type": "string",
              "example": "9876543210"
            },
            "addressType": {
              "type": "string",
              "enum": [
                "HOME",
                "WORK",
                "SITE",
                "OTHER"
              ],
              "example": "HOME"
            },
            "addressName": {
              "type": "string",
              "example": "Parents Home",
              "maxLength": 100,
              "description": "Required when addressType is OTHER; optional for HOME, WORK, and SITE (defaults to the type label)."
            },
            "gstNumber": {
              "type": "object",
              "example": "27AAPFU0939F1ZV",
              "nullable": true,
              "description": "Optional GSTIN for billing addresses."
            },
            "isDefault": {
              "type": "boolean",
              "example": false,
              "description": "When true, this address becomes the only default (any previous default is cleared). The first address for a user is always default, even if this is omitted or false."
            }
          },
          "required": [
            "address",
            "pincode",
            "city",
            "state",
            "country",
            "receiverName",
            "receiverContact",
            "addressType"
          ]
        },
        "UpdateUserAddressDto": {
          "type": "object",
          "properties": {
            "address": {
              "type": "string",
              "example": "221B Baker Street, Near City Mall",
              "description": "Full delivery address."
            },
            "pincode": {
              "type": "string",
              "example": "400001"
            },
            "city": {
              "type": "string",
              "example": "Mumbai",
              "maxLength": 100
            },
            "state": {
              "type": "string",
              "example": "Maharashtra",
              "maxLength": 100
            },
            "country": {
              "type": "string",
              "example": "India",
              "maxLength": 100
            },
            "receiverName": {
              "type": "string",
              "example": "Rahul Sharma",
              "maxLength": 255
            },
            "receiverContact": {
              "type": "string",
              "example": "9876543210"
            },
            "addressType": {
              "type": "string",
              "enum": [
                "HOME",
                "WORK",
                "SITE",
                "OTHER"
              ],
              "example": "HOME"
            },
            "addressName": {
              "type": "string",
              "example": "Parents Home",
              "maxLength": 100,
              "description": "Required when addressType is OTHER; optional for HOME, WORK, and SITE (defaults to the type label)."
            },
            "gstNumber": {
              "type": "object",
              "example": "27AAPFU0939F1ZV",
              "nullable": true,
              "description": "Optional GSTIN for billing addresses."
            },
            "isDefault": {
              "type": "boolean",
              "example": false,
              "description": "When true, this address becomes the only default (any previous default is cleared). The first address for a user is always default, even if this is omitted or false."
            }
          },
          "required": [
            "address",
            "pincode",
            "city",
            "state",
            "country",
            "receiverName",
            "receiverContact",
            "addressType"
          ]
        },
        "PatchUserAddressDto": {
          "type": "object",
          "properties": {
            "address": {
              "type": "string",
              "example": "221B Baker Street, Near City Mall",
              "description": "Full delivery address."
            },
            "pincode": {
              "type": "string",
              "example": "400001"
            },
            "city": {
              "type": "string",
              "example": "Mumbai",
              "maxLength": 100
            },
            "state": {
              "type": "string",
              "example": "Maharashtra",
              "maxLength": 100
            },
            "country": {
              "type": "string",
              "example": "India",
              "maxLength": 100
            },
            "receiverName": {
              "type": "string",
              "example": "Rahul Sharma",
              "maxLength": 255
            },
            "receiverContact": {
              "type": "string",
              "example": "9876543210"
            },
            "addressType": {
              "type": "string",
              "enum": [
                "HOME",
                "WORK",
                "SITE",
                "OTHER"
              ],
              "example": "HOME"
            },
            "addressName": {
              "type": "string",
              "example": "Parents Home",
              "maxLength": 100,
              "description": "Required when addressType is OTHER; optional for HOME, WORK, and SITE (defaults to the type label)."
            },
            "gstNumber": {
              "type": "object",
              "example": "27AAPFU0939F1ZV",
              "nullable": true,
              "description": "Optional GSTIN for billing addresses."
            },
            "isDefault": {
              "type": "boolean",
              "example": false,
              "description": "When true, this address becomes the only default (any previous default is cleared). The first address for a user is always default, even if this is omitted or false."
            }
          }
        },
        "CartProductSummaryResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productName": {
              "type": "string",
              "example": "TMT Bar 12mm"
            },
            "shortDescription": {
              "type": "string",
              "example": "High-grade TMT for construction.",
              "nullable": true
            },
            "imagePath": {
              "type": "string",
              "example": "https://cdn.example.com/product-images/productImage-1719000000000.jpg",
              "nullable": true
            },
            "rate": {
              "type": "number",
              "example": 2352,
              "nullable": true
            },
            "mrp": {
              "type": "number",
              "example": 2572,
              "nullable": true
            },
            "conversionRate": {
              "type": "number",
              "example": 1000,
              "nullable": true
            },
            "isActive": {
              "type": "boolean"
            }
          },
          "required": [
            "id",
            "productName",
            "shortDescription",
            "imagePath",
            "rate",
            "mrp",
            "conversionRate",
            "isActive"
          ]
        },
        "CartVariantOptionResponseDto": {
          "type": "object",
          "properties": {
            "attributeId": {
              "type": "string",
              "format": "uuid"
            },
            "attributeName": {
              "type": "string",
              "example": "Grade"
            },
            "attributeValueId": {
              "type": "string",
              "format": "uuid"
            },
            "value": {
              "type": "string",
              "example": "550D"
            },
            "adjustmentType": {
              "type": "string",
              "enum": [
                "extra",
                "lower"
              ],
              "example": "extra"
            },
            "adjustmentAmount": {
              "type": "number",
              "example": 150
            }
          },
          "required": [
            "attributeId",
            "attributeName",
            "attributeValueId",
            "value",
            "adjustmentType",
            "adjustmentAmount"
          ]
        },
        "CartVariantSummaryResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "sku": {
              "type": "string",
              "example": "TMT-12-550D"
            },
            "name": {
              "type": "string",
              "example": "TMT Bar 12mm · 550D"
            },
            "options": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CartVariantOptionResponseDto"
              }
            },
            "computedPriceAdjustment": {
              "type": "number",
              "example": 150
            },
            "priceAdjustmentOverride": {
              "type": "number",
              "example": null,
              "nullable": true
            },
            "isActive": {
              "type": "boolean"
            },
            "isRemoved": {
              "type": "boolean"
            }
          },
          "required": [
            "id",
            "sku",
            "name",
            "options",
            "computedPriceAdjustment",
            "priceAdjustmentOverride",
            "isActive",
            "isRemoved"
          ]
        },
        "CartItemResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productId": {
              "type": "string",
              "format": "uuid"
            },
            "product": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/CartProductSummaryResponseDto"
                }
              ]
            },
            "variantId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "variant": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/CartVariantSummaryResponseDto"
                }
              ]
            },
            "unitId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "unit": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "customerBuyUnitId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "customerBuyUnit": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "adSellUnitId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "adSellUnit": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "categoryId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "category": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "quantity": {
              "type": "number",
              "example": 3
            },
            "unitPrice": {
              "type": "number",
              "example": 2352,
              "nullable": true,
              "description": "Live unit selling price (product rate + effective variant adjustment). Null when the line has no billable rate."
            },
            "mrp": {
              "type": "number",
              "example": 2572,
              "nullable": true
            },
            "lineTotal": {
              "type": "number",
              "example": 7056,
              "nullable": true
            },
            "lineSavings": {
              "type": "number",
              "example": 660,
              "nullable": true
            },
            "lastSeenUnitPrice": {
              "type": "number",
              "example": 2200,
              "nullable": true,
              "description": "Last unit price shown to the user. Used only for price-change warnings."
            },
            "priceChanged": {
              "type": "boolean",
              "example": false
            },
            "oldPrice": {
              "type": "number",
              "example": null,
              "nullable": true
            },
            "currentPrice": {
              "type": "number",
              "example": null,
              "nullable": true
            },
            "isAvailable": {
              "type": "boolean",
              "example": true
            },
            "unavailableReason": {
              "type": "string",
              "enum": [
                "PRODUCT_NOT_FOUND",
                "PRODUCT_INACTIVE",
                "CATEGORY_INACTIVE",
                "VARIANT_REQUIRED",
                "VARIANT_NOT_FOUND",
                "VARIANT_INACTIVE",
                "VARIANT_REMOVED",
                "VARIANT_MISMATCH",
                "RATE_MISSING",
                "UNIT_CHANGED"
              ],
              "nullable": true,
              "example": null
            },
            "unitChanged": {
              "type": "boolean",
              "example": false,
              "description": "True when the product customer-buy unit changed after the line was added."
            },
            "moq": {
              "type": "number",
              "example": null,
              "nullable": true,
              "description": "Null until products store a minimum order quantity."
            },
            "moqWarning": {
              "type": "string",
              "example": null,
              "nullable": true,
              "description": "Null until MOQ rules exist on the product or category."
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productId",
            "product",
            "variantId",
            "variant",
            "unitId",
            "unit",
            "customerBuyUnitId",
            "customerBuyUnit",
            "adSellUnitId",
            "adSellUnit",
            "categoryId",
            "category",
            "quantity",
            "unitPrice",
            "mrp",
            "lineTotal",
            "lineSavings",
            "lastSeenUnitPrice",
            "priceChanged",
            "oldPrice",
            "currentPrice",
            "isAvailable",
            "unavailableReason",
            "unitChanged",
            "moq",
            "moqWarning",
            "createdAt",
            "updatedAt"
          ]
        },
        "CartGroupResponseDto": {
          "type": "object",
          "properties": {
            "categoryId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "category": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "items": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CartItemResponseDto"
              }
            }
          },
          "required": [
            "categoryId",
            "category",
            "items"
          ]
        },
        "CartSummaryResponseDto": {
          "type": "object",
          "properties": {
            "itemsTotal": {
              "type": "number",
              "example": 7056
            },
            "mrpTotal": {
              "type": "number",
              "example": 7716
            },
            "productSavings": {
              "type": "number",
              "example": 660
            },
            "deliveryCharge": {
              "type": "number",
              "example": 0
            },
            "deliveryChargeMrp": {
              "type": "number",
              "example": 0
            },
            "deliverySavings": {
              "type": "number",
              "example": 0
            },
            "totalSavings": {
              "type": "number",
              "example": 660
            },
            "taxableAmount": {
              "type": "number",
              "example": 7056
            },
            "gstRate": {
              "type": "number",
              "example": 18
            },
            "gstAmount": {
              "type": "number",
              "example": 1270.08
            },
            "grandTotal": {
              "type": "number",
              "example": 8326.08
            }
          },
          "required": [
            "itemsTotal",
            "mrpTotal",
            "productSavings",
            "deliveryCharge",
            "deliveryChargeMrp",
            "deliverySavings",
            "totalSavings",
            "taxableAmount",
            "gstRate",
            "gstAmount",
            "grandTotal"
          ]
        },
        "CartResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "userId": {
              "type": "string",
              "format": "uuid"
            },
            "deliveryAddressId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "deliveryAddress": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/UserAddressResponseDto"
                }
              ]
            },
            "pincode": {
              "type": "string",
              "example": "400001",
              "nullable": true
            },
            "pincodeSource": {
              "type": "string",
              "enum": [
                "deliveryAddress",
                "defaultAddress",
                "locationPincode"
              ],
              "nullable": true,
              "example": "deliveryAddress"
            },
            "isServiceable": {
              "type": "boolean",
              "example": true,
              "description": "True when a pincode is resolved. Pincode-level serviceability (M09) is not enforced yet, so any resolved pincode is treated as deliverable."
            },
            "items": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CartItemResponseDto"
              }
            },
            "groups": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CartGroupResponseDto"
              }
            },
            "summary": {
              "$ref": "#/components/schemas/CartSummaryResponseDto"
            },
            "itemCount": {
              "type": "number",
              "example": 3,
              "description": "Sum of quantities across every line, including unavailable lines."
            },
            "availableItemCount": {
              "type": "number",
              "example": 3
            },
            "hasUnavailableItems": {
              "type": "boolean",
              "example": false
            },
            "hasPriceChanges": {
              "type": "boolean",
              "example": false
            },
            "canCheckout": {
              "type": "boolean",
              "example": true
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "userId",
            "deliveryAddressId",
            "deliveryAddress",
            "pincode",
            "pincodeSource",
            "isServiceable",
            "items",
            "groups",
            "summary",
            "itemCount",
            "availableItemCount",
            "hasUnavailableItems",
            "hasPriceChanges",
            "canCheckout",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "CartIssueResponseDto": {
          "type": "object",
          "properties": {
            "code": {
              "type": "string",
              "enum": [
                "EMPTY_CART",
                "PINCODE_REQUIRED",
                "ADDRESS_REQUIRED",
                "PRODUCT_NOT_FOUND",
                "PRODUCT_INACTIVE",
                "CATEGORY_INACTIVE",
                "VARIANT_REQUIRED",
                "VARIANT_NOT_FOUND",
                "VARIANT_INACTIVE",
                "VARIANT_REMOVED",
                "VARIANT_MISMATCH",
                "RATE_MISSING",
                "UNIT_CHANGED",
                "PRICE_CHANGED"
              ],
              "example": "PRICE_CHANGED"
            },
            "message": {
              "type": "string",
              "example": "Price changed since this item was last viewed."
            },
            "cartItemId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "productId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            }
          },
          "required": [
            "code",
            "message",
            "cartItemId",
            "productId"
          ]
        },
        "CartValidateResponseDto": {
          "type": "object",
          "properties": {
            "canProceed": {
              "type": "boolean",
              "example": false
            },
            "issues": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CartIssueResponseDto"
              }
            },
            "cart": {
              "$ref": "#/components/schemas/CartResponseDto"
            }
          },
          "required": [
            "canProceed",
            "issues",
            "cart"
          ]
        },
        "AddCartItemDto": {
          "type": "object",
          "properties": {
            "productId": {
              "type": "string",
              "format": "uuid",
              "example": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"
            },
            "variantId": {
              "type": "object",
              "format": "uuid",
              "nullable": true,
              "example": "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
              "description": "Required when the product has variants. Omit or null for products without variants."
            },
            "quantity": {
              "type": "number",
              "example": 3,
              "description": "Whole-number quantity in the product customer-buy unit. Re-adding the same product and variant increments the existing line."
            }
          },
          "required": [
            "productId",
            "quantity"
          ]
        },
        "UpdateCartItemQuantityDto": {
          "type": "object",
          "properties": {
            "quantity": {
              "type": "number",
              "example": 2,
              "description": "New whole-number quantity in the customer-buy unit. 0 removes the line."
            }
          },
          "required": [
            "quantity"
          ]
        },
        "EditCartItemVariantDto": {
          "type": "object",
          "properties": {
            "variantId": {
              "type": "string",
              "format": "uuid",
              "example": "cccccccc-cccc-cccc-cccc-cccccccccccc",
              "description": "Replacement variant. If that variant is already in the cart, the two lines are merged."
            }
          },
          "required": [
            "variantId"
          ]
        },
        "SetCartDeliveryAddressDto": {
          "type": "object",
          "properties": {
            "addressId": {
              "type": "string",
              "format": "uuid",
              "example": "dddddddd-dddd-dddd-dddd-dddddddddddd",
              "description": "User address to deliver to. The cart is re-priced against this address pincode."
            }
          },
          "required": [
            "addressId"
          ]
        },
        "CreateRoleDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Platform Admin",
              "maxLength": 100
            },
            "slug": {
              "type": "string",
              "example": "platform-admin",
              "maxLength": 100,
              "description": "Lowercase kebab-case slug"
            }
          },
          "required": [
            "name",
            "slug"
          ]
        },
        "UpdateRoleDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Platform Admin",
              "maxLength": 100
            },
            "slug": {
              "type": "string",
              "example": "platform-admin",
              "maxLength": 100,
              "description": "Lowercase kebab-case slug"
            }
          }
        },
        "CategoryImageResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "categoryId": {
              "type": "string",
              "format": "uuid"
            },
            "originalFileName": {
              "type": "string",
              "example": "tmt.jpg"
            },
            "fileName": {
              "type": "string",
              "example": "categoryImage-1719000000000.jpg"
            },
            "filePath": {
              "type": "string",
              "example": "https://cdn.example.com/category-images/categoryImage-1719000000000.jpg"
            },
            "isActive": {
              "type": "boolean"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "categoryId",
            "originalFileName",
            "fileName",
            "filePath",
            "isActive",
            "createdAt",
            "updatedAt"
          ]
        },
        "CategoryResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "TMT"
            },
            "description": {
              "type": "string",
              "example": "TMT bars, sold by size",
              "nullable": true
            },
            "isComingSoon": {
              "type": "boolean",
              "example": false,
              "description": "When true, the category is shown as coming soon."
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "images": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CategoryImageResponseDto"
              }
            },
            "productsCount": {
              "type": "number",
              "example": 5,
              "description": "Count of non-deleted products linked to this category."
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "name",
            "description",
            "isComingSoon",
            "sortOrder",
            "images",
            "productsCount",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "CategoryStatisticsResponseDto": {
          "type": "object",
          "properties": {
            "total": {
              "type": "number",
              "example": 12,
              "description": "Total non-deleted categories."
            },
            "active": {
              "type": "number",
              "example": 10,
              "description": "Active non-deleted categories."
            },
            "inactive": {
              "type": "number",
              "example": 2,
              "description": "Inactive non-deleted categories."
            }
          },
          "required": [
            "total",
            "active",
            "inactive"
          ]
        },
        "CreateCategoryDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "TMT",
              "maxLength": 100
            },
            "description": {
              "type": "object",
              "example": "TMT bars, sold by size",
              "nullable": true
            },
            "isComingSoon": {
              "type": "boolean",
              "example": false,
              "description": "Optional. When true, the category is shown as coming soon. Defaults to false."
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0,
              "description": "Optional display order. Lower values appear first. When omitted on create, appends after the current max."
            }
          },
          "required": [
            "name"
          ]
        },
        "UpdateCategoryDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "TMT",
              "maxLength": 100
            },
            "description": {
              "type": "object",
              "example": "TMT bars, sold by size",
              "nullable": true
            },
            "isComingSoon": {
              "type": "boolean",
              "example": false,
              "description": "Optional. When true, the category is shown as coming soon. Defaults to false."
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0,
              "description": "Optional display order. Lower values appear first. When omitted on create, appends after the current max."
            }
          }
        },
        "CategoryImageBulkDeleteResponseDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "BulkDeleteCategoryImagesDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "description": "IDs of category images to soft-delete.",
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "BrandImageResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "brandId": {
              "type": "string",
              "format": "uuid"
            },
            "originalFileName": {
              "type": "string",
              "example": "logo.jpg"
            },
            "fileName": {
              "type": "string",
              "example": "brandImage-1719000000000.jpg"
            },
            "filePath": {
              "type": "string",
              "example": "https://cdn.example.com/brand-images/brandImage-1719000000000.jpg"
            },
            "isActive": {
              "type": "boolean"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "brandId",
            "originalFileName",
            "fileName",
            "filePath",
            "isActive",
            "createdAt",
            "updatedAt"
          ]
        },
        "BrandResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Jumbo TMT"
            },
            "description": {
              "type": "string",
              "example": "Explore all products",
              "nullable": true
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "images": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/BrandImageResponseDto"
              }
            },
            "productsCount": {
              "type": "number",
              "example": 5,
              "description": "Count of non-deleted products linked to this brand."
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "name",
            "description",
            "sortOrder",
            "images",
            "productsCount",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "BrandStatisticsResponseDto": {
          "type": "object",
          "properties": {
            "total": {
              "type": "number",
              "example": 12,
              "description": "Total non-deleted brands."
            },
            "active": {
              "type": "number",
              "example": 10,
              "description": "Active non-deleted brands."
            },
            "inactive": {
              "type": "number",
              "example": 2,
              "description": "Inactive non-deleted brands."
            }
          },
          "required": [
            "total",
            "active",
            "inactive"
          ]
        },
        "CreateBrandDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Jumbo TMT",
              "maxLength": 100
            },
            "description": {
              "type": "object",
              "example": "Explore all products",
              "nullable": true
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0,
              "description": "Optional display order. Lower values appear first. When omitted on create, appends after the current max."
            }
          },
          "required": [
            "name"
          ]
        },
        "UpdateBrandDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Jumbo TMT",
              "maxLength": 100
            },
            "description": {
              "type": "object",
              "example": "Explore all products",
              "nullable": true
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0,
              "description": "Optional display order. Lower values appear first. When omitted on create, appends after the current max."
            }
          }
        },
        "BrandImageBulkDeleteResponseDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "BulkDeleteBrandImagesDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "description": "IDs of brand images to soft-delete.",
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "BannerResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Home Hero"
            },
            "image": {
              "type": "string",
              "example": "https://cdn.example.com/banner-images/banner-1719000000000-0.jpg"
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "name",
            "image",
            "sortOrder",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ReorderBannerItemDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0
            }
          },
          "required": [
            "id",
            "sortOrder"
          ]
        },
        "ReorderBannersDto": {
          "type": "object",
          "properties": {
            "items": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ReorderBannerItemDto"
              }
            }
          },
          "required": [
            "items"
          ]
        },
        "UnitResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Coil"
            },
            "shortCode": {
              "type": "string",
              "example": "coil"
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "name",
            "shortCode",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "UnitStatisticsResponseDto": {
          "type": "object",
          "properties": {
            "total": {
              "type": "number",
              "example": 12,
              "description": "Total non-deleted units."
            },
            "active": {
              "type": "number",
              "example": 10,
              "description": "Active non-deleted units."
            },
            "inactive": {
              "type": "number",
              "example": 2,
              "description": "Inactive non-deleted units."
            }
          },
          "required": [
            "total",
            "active",
            "inactive"
          ]
        },
        "CreateUnitDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Coil",
              "maxLength": 100,
              "description": "Shown to customers and ADs, e.g. Bhari, Ton, Bag."
            },
            "shortCode": {
              "type": "string",
              "example": "coil",
              "maxLength": 6,
              "description": "1-6 lowercase letters. Must be unique. Used on orders, invoices and conversions."
            },
            "isActive": {
              "type": "boolean",
              "example": true,
              "description": "Inactive units cannot be picked for new products."
            }
          },
          "required": [
            "name",
            "shortCode"
          ]
        },
        "UpdateUnitDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Coil",
              "maxLength": 100,
              "description": "Shown to customers and ADs, e.g. Bhari, Ton, Bag."
            },
            "shortCode": {
              "type": "string",
              "example": "coil",
              "maxLength": 6,
              "description": "1-6 lowercase letters. Must be unique. Used on orders, invoices and conversions."
            },
            "isActive": {
              "type": "boolean",
              "example": true,
              "description": "Inactive units cannot be picked for new products."
            }
          }
        },
        "ProductImageResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productId": {
              "type": "string",
              "format": "uuid"
            },
            "originalFileName": {
              "type": "string",
              "example": "tmt.jpg"
            },
            "fileName": {
              "type": "string",
              "example": "productImage-1719000000000.jpg"
            },
            "filePath": {
              "type": "string",
              "example": "https://cdn.example.com/product-images/productImage-1719000000000.jpg"
            },
            "isActive": {
              "type": "boolean"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productId",
            "originalFileName",
            "fileName",
            "filePath",
            "isActive",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductFeatureHighlightResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productId": {
              "type": "string",
              "format": "uuid"
            },
            "icon": {
              "type": "string",
              "example": "https://cdn.example.com/product-feature-highlight-icons/featureHighlightIcon-1719000000000-0.png",
              "description": "Public URL of the uploaded icon image, or null if not uploaded yet.",
              "nullable": true
            },
            "shortTitle": {
              "type": "string",
              "example": "Strong"
            },
            "shortDescription": {
              "type": "string",
              "example": "Build"
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productId",
            "icon",
            "shortTitle",
            "shortDescription",
            "sortOrder",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductSpecHighlightResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productId": {
              "type": "string",
              "format": "uuid"
            },
            "label": {
              "type": "string",
              "example": "Brand"
            },
            "value": {
              "type": "string",
              "example": "Jumbo TMT"
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productId",
            "label",
            "value",
            "sortOrder",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductVariationAttributeValueImageResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productId": {
              "type": "string",
              "format": "uuid"
            },
            "attributeValueId": {
              "type": "string",
              "format": "uuid"
            },
            "originalFileName": {
              "type": "string",
              "example": "bend.jpg"
            },
            "fileName": {
              "type": "string",
              "example": "productVariationAttributeValueImage-1719000000000-0.jpg"
            },
            "filePath": {
              "type": "string",
              "example": "https://cdn.example.com/product-variation-attribute-value-images/productVariationAttributeValueImage-1719000000000-0.jpg"
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "updatedBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productId",
            "attributeValueId",
            "originalFileName",
            "fileName",
            "filePath",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductVariationAttributeValueResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "attributeId": {
              "type": "string",
              "format": "uuid"
            },
            "value": {
              "type": "string",
              "example": "550D"
            },
            "hintText": {
              "type": "object",
              "example": "High tensile strength for heavy structures.",
              "nullable": true
            },
            "adjustmentType": {
              "type": "string",
              "enum": [
                "extra",
                "lower"
              ],
              "example": "extra"
            },
            "adjustmentAmount": {
              "type": "number",
              "example": 1500
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "image": {
              "nullable": true,
              "description": "Optional image for this value. Null when no image is uploaded.",
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/ProductVariationAttributeValueImageResponseDto"
                }
              ]
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "updatedBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "attributeId",
            "value",
            "hintText",
            "adjustmentType",
            "adjustmentAmount",
            "sortOrder",
            "image",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductVariationAttributeResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productId": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "Grade"
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "updatedBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            },
            "values": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductVariationAttributeValueResponseDto"
              }
            }
          },
          "required": [
            "id",
            "productId",
            "name",
            "sortOrder",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt",
            "values"
          ]
        },
        "ProductVariantOptionResponseDto": {
          "type": "object",
          "properties": {
            "attributeId": {
              "type": "string",
              "format": "uuid"
            },
            "attributeName": {
              "type": "string",
              "example": "Grade"
            },
            "attributeValueId": {
              "type": "string",
              "format": "uuid"
            },
            "value": {
              "type": "string",
              "example": "550D"
            },
            "hintText": {
              "type": "object",
              "example": "High tensile strength for heavy structures.",
              "nullable": true
            },
            "adjustmentType": {
              "type": "string",
              "enum": [
                "extra",
                "lower"
              ],
              "example": "extra"
            },
            "adjustmentAmount": {
              "type": "number",
              "example": 1500
            }
          },
          "required": [
            "attributeId",
            "attributeName",
            "attributeValueId",
            "value",
            "hintText",
            "adjustmentType",
            "adjustmentAmount"
          ]
        },
        "ProductVariantImageResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productId": {
              "type": "string",
              "format": "uuid"
            },
            "variantId": {
              "type": "string",
              "format": "uuid"
            },
            "originalFileName": {
              "type": "string",
              "example": "tmt-550d.jpg"
            },
            "fileName": {
              "type": "string",
              "example": "productVariantImage-1719000000000-0.jpg"
            },
            "filePath": {
              "type": "string",
              "example": "https://cdn.example.com/product-variant-images/productVariantImage-1719000000000-0.jpg"
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "updatedBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productId",
            "variantId",
            "originalFileName",
            "fileName",
            "filePath",
            "sortOrder",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductVariantResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productId": {
              "type": "string",
              "format": "uuid"
            },
            "name": {
              "type": "string",
              "example": "TMT 8mm · 550D"
            },
            "options": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductVariantOptionResponseDto"
              }
            },
            "sku": {
              "type": "string",
              "example": "TMT-8-550D"
            },
            "isActive": {
              "type": "boolean"
            },
            "isNew": {
              "type": "boolean"
            },
            "isRemoved": {
              "type": "boolean"
            },
            "orderCount": {
              "type": "number",
              "example": 0
            },
            "computedPriceAdjustment": {
              "type": "number",
              "example": 1500,
              "description": "Signed net of attribute adjustments. Positive adds to the base price. Negative subtracts."
            },
            "priceAdjustmentOverride": {
              "type": "object",
              "example": null,
              "nullable": true,
              "description": "Signed override. When set, it replaces computedPriceAdjustment."
            },
            "imageCount": {
              "type": "number",
              "example": 1
            },
            "images": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductVariantImageResponseDto"
              }
            },
            "createdBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "updatedBy": {
              "type": "object",
              "format": "uuid",
              "nullable": true
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productId",
            "name",
            "options",
            "sku",
            "isActive",
            "isNew",
            "isRemoved",
            "orderCount",
            "computedPriceAdjustment",
            "priceAdjustmentOverride",
            "imageCount",
            "images",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productName": {
              "type": "string",
              "example": "TMT Bar 12mm"
            },
            "categoryId": {
              "type": "string",
              "format": "uuid",
              "example": "11111111-1111-1111-1111-111111111111"
            },
            "category": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/CategoryResponseDto"
                }
              ]
            },
            "brandId": {
              "type": "string",
              "format": "uuid",
              "nullable": true,
              "example": "22222222-2222-2222-2222-222222222222"
            },
            "brand": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/BrandResponseDto"
                }
              ]
            },
            "customerBuyUnitId": {
              "type": "string",
              "format": "uuid",
              "nullable": true,
              "example": "33333333-3333-3333-3333-333333333333"
            },
            "customerBuyUnit": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/UnitResponseDto"
                }
              ]
            },
            "adSellUnitId": {
              "type": "string",
              "format": "uuid",
              "nullable": true,
              "example": "44444444-4444-4444-4444-444444444444"
            },
            "adSellUnit": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/UnitResponseDto"
                }
              ]
            },
            "conversionRate": {
              "type": "number",
              "example": 1000,
              "nullable": true,
              "description": "How many customer-buy units equal one AD-sell unit (e.g. 1000 kg per 1 ton)."
            },
            "rate": {
              "type": "number",
              "example": 55000,
              "nullable": true,
              "description": "Base product rate."
            },
            "mrp": {
              "type": "number",
              "example": 62000,
              "nullable": true,
              "description": "Maximum retail price."
            },
            "discountAmount": {
              "type": "number",
              "example": 7000,
              "nullable": true,
              "description": "Calculated as mrp - rate. Null when mrp or rate is null. Not stored."
            },
            "description": {
              "type": "string",
              "example": "Full product description for catalog detail pages.",
              "nullable": true
            },
            "shortDescription": {
              "type": "string",
              "example": "High-grade TMT for construction.",
              "nullable": true
            },
            "returnRefundPolicy": {
              "type": "string",
              "example": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
              "nullable": true
            },
            "images": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductImageResponseDto"
              }
            },
            "featureHighlights": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
              }
            },
            "specHighlights": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
              }
            },
            "variationAttributes": {
              "description": "Same payload as GET /products/:productId/variation-attributes. Empty when none are saved.",
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductVariationAttributeResponseDto"
              }
            },
            "variants": {
              "description": "Same payload as GET /products/:productId/variants. Empty when none are generated.",
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductVariantResponseDto"
              }
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productName",
            "categoryId",
            "category",
            "brandId",
            "brand",
            "customerBuyUnitId",
            "customerBuyUnit",
            "adSellUnitId",
            "adSellUnit",
            "conversionRate",
            "rate",
            "mrp",
            "discountAmount",
            "description",
            "shortDescription",
            "returnRefundPolicy",
            "images",
            "featureHighlights",
            "specHighlights",
            "variationAttributes",
            "variants",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductListItemResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "productName": {
              "type": "string",
              "example": "TMT Bar 12mm"
            },
            "categoryId": {
              "type": "string",
              "format": "uuid",
              "example": "11111111-1111-1111-1111-111111111111"
            },
            "category": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "brandId": {
              "type": "string",
              "format": "uuid",
              "nullable": true,
              "example": "22222222-2222-2222-2222-222222222222"
            },
            "brand": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "customerBuyUnitId": {
              "type": "string",
              "format": "uuid",
              "nullable": true,
              "example": "33333333-3333-3333-3333-333333333333"
            },
            "customerBuyUnit": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "adSellUnitId": {
              "type": "string",
              "format": "uuid",
              "nullable": true,
              "example": "44444444-4444-4444-4444-444444444444"
            },
            "adSellUnit": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "conversionRate": {
              "type": "number",
              "example": 1000,
              "nullable": true,
              "description": "How many customer-buy units equal one AD-sell unit (e.g. 1000 kg per 1 ton)."
            },
            "rate": {
              "type": "number",
              "example": 55000,
              "nullable": true,
              "description": "Base product rate."
            },
            "mrp": {
              "type": "number",
              "example": 62000,
              "nullable": true,
              "description": "Maximum retail price."
            },
            "discountAmount": {
              "type": "number",
              "example": 7000,
              "nullable": true,
              "description": "Calculated as mrp - rate. Null when mrp or rate is null. Not stored."
            },
            "description": {
              "type": "string",
              "example": "Full product description for catalog detail pages.",
              "nullable": true
            },
            "shortDescription": {
              "type": "string",
              "example": "High-grade TMT for construction.",
              "nullable": true
            },
            "returnRefundPolicy": {
              "type": "string",
              "example": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
              "nullable": true
            },
            "images": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductImageResponseDto"
              }
            },
            "featureHighlights": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductFeatureHighlightResponseDto"
              }
            },
            "specHighlights": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductSpecHighlightResponseDto"
              }
            },
            "optionsCount": {
              "type": "number",
              "example": 6,
              "description": "Number of live variants that are not removed. Includes inactive variants. Shown as Options on the app listing."
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "productName",
            "categoryId",
            "category",
            "brandId",
            "brand",
            "customerBuyUnitId",
            "customerBuyUnit",
            "adSellUnitId",
            "adSellUnit",
            "conversionRate",
            "rate",
            "mrp",
            "discountAmount",
            "description",
            "shortDescription",
            "returnRefundPolicy",
            "images",
            "featureHighlights",
            "specHighlights",
            "optionsCount",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductFilterAttributeResponseDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Diameter"
            },
            "values": {
              "example": [
                "8mm",
                "10mm",
                "12mm"
              ],
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "required": [
            "name",
            "values"
          ]
        },
        "ProductFiltersResponseDto": {
          "type": "object",
          "properties": {
            "categories": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/RelatedNameDto"
              }
            },
            "brands": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/RelatedNameDto"
              }
            },
            "products": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/RelatedNameDto"
              }
            },
            "customerBuyUnits": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/RelatedNameDto"
              }
            },
            "adSellUnits": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/RelatedNameDto"
              }
            },
            "attributes": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductFilterAttributeResponseDto"
              }
            },
            "appliedScope": {
              "type": "string",
              "enum": [
                "brand",
                "category",
                "none"
              ],
              "example": "category",
              "description": "Brand configurations win when any selected brand has an active config. Otherwise category configurations apply. `none` means no extra variation filters are configured for the current selection."
            }
          },
          "required": [
            "categories",
            "brands",
            "products",
            "customerBuyUnits",
            "adSellUnits",
            "attributes",
            "appliedScope"
          ]
        },
        "CreateProductFeatureHighlightDto": {
          "type": "object",
          "properties": {
            "shortTitle": {
              "type": "string",
              "example": "Strong",
              "maxLength": 100
            },
            "shortDescription": {
              "type": "string",
              "example": "Build",
              "maxLength": 255
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0
            }
          },
          "required": [
            "shortTitle",
            "shortDescription"
          ]
        },
        "CreateProductSpecHighlightDto": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "example": "Brand",
              "maxLength": 100
            },
            "value": {
              "type": "string",
              "example": "Jumbo TMT",
              "maxLength": 255
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0
            }
          },
          "required": [
            "label",
            "value"
          ]
        },
        "CreateProductDto": {
          "type": "object",
          "properties": {
            "productName": {
              "type": "string",
              "example": "TMT Bar 12mm",
              "maxLength": 255
            },
            "categoryId": {
              "type": "string",
              "format": "uuid",
              "example": "11111111-1111-1111-1111-111111111111"
            },
            "brandId": {
              "type": "object",
              "format": "uuid",
              "nullable": true,
              "example": "22222222-2222-2222-2222-222222222222",
              "description": "Optional. Link product to a brand."
            },
            "customerBuyUnitId": {
              "type": "object",
              "format": "uuid",
              "nullable": true,
              "example": "33333333-3333-3333-3333-333333333333",
              "description": "Optional. Unit customers buy in (e.g. kg, piece). Must be an active unit."
            },
            "adSellUnitId": {
              "type": "object",
              "format": "uuid",
              "nullable": true,
              "example": "44444444-4444-4444-4444-444444444444",
              "description": "Optional. Unit ADs sell in (e.g. ton, bag). Must be an active unit."
            },
            "conversionRate": {
              "type": "object",
              "example": 1000,
              "nullable": true,
              "description": "Optional. How many customer-buy units equal one AD-sell unit (e.g. 1000 kg per 1 ton). Must be greater than 0."
            },
            "rate": {
              "type": "object",
              "example": 55000,
              "nullable": true,
              "description": "Optional. Base product rate. Must be zero or greater when set."
            },
            "mrp": {
              "type": "object",
              "example": 62000,
              "nullable": true,
              "description": "Optional. Maximum retail price. Must be zero or greater when set."
            },
            "description": {
              "type": "object",
              "example": "Full product description for catalog detail pages.",
              "nullable": true,
              "description": "Optional. Full product description."
            },
            "shortDescription": {
              "type": "object",
              "example": "High-grade TMT for construction.",
              "maxLength": 500,
              "nullable": true,
              "description": "Optional. Short summary shown in lists and cards."
            },
            "returnRefundPolicy": {
              "type": "object",
              "example": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
              "nullable": true,
              "description": "Optional. Product-wise returns and refund policy."
            },
            "featureHighlights": {
              "description": "Optional. Feature highlights created with the product (text only; upload icons later via feature-highlight update). Each item needs shortTitle and shortDescription; sortOrder defaults to index.",
              "example": [
                {
                  "shortTitle": "Strong",
                  "shortDescription": "Build",
                  "sortOrder": 0
                },
                {
                  "shortTitle": "Durable",
                  "shortDescription": "Long lasting",
                  "sortOrder": 1
                }
              ],
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CreateProductFeatureHighlightDto"
              }
            },
            "specHighlights": {
              "description": "Optional. Spec highlights created with the product. Each item needs label and value; sortOrder defaults to index.",
              "example": [
                {
                  "label": "Diameter",
                  "value": "12mm",
                  "sortOrder": 0
                },
                {
                  "label": "Grade",
                  "value": "Fe 500D",
                  "sortOrder": 1
                }
              ],
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CreateProductSpecHighlightDto"
              }
            }
          },
          "required": [
            "productName",
            "categoryId"
          ]
        },
        "UpdateProductDto": {
          "type": "object",
          "properties": {
            "productName": {
              "type": "string",
              "example": "TMT Bar 12mm",
              "maxLength": 255
            },
            "categoryId": {
              "type": "string",
              "format": "uuid",
              "example": "11111111-1111-1111-1111-111111111111"
            },
            "brandId": {
              "type": "object",
              "format": "uuid",
              "nullable": true,
              "example": "22222222-2222-2222-2222-222222222222",
              "description": "Optional. Link product to a brand."
            },
            "customerBuyUnitId": {
              "type": "object",
              "format": "uuid",
              "nullable": true,
              "example": "33333333-3333-3333-3333-333333333333",
              "description": "Optional. Unit customers buy in (e.g. kg, piece). Must be an active unit."
            },
            "adSellUnitId": {
              "type": "object",
              "format": "uuid",
              "nullable": true,
              "example": "44444444-4444-4444-4444-444444444444",
              "description": "Optional. Unit ADs sell in (e.g. ton, bag). Must be an active unit."
            },
            "conversionRate": {
              "type": "object",
              "example": 1000,
              "nullable": true,
              "description": "Optional. How many customer-buy units equal one AD-sell unit (e.g. 1000 kg per 1 ton). Must be greater than 0."
            },
            "rate": {
              "type": "object",
              "example": 55000,
              "nullable": true,
              "description": "Optional. Base product rate. Must be zero or greater when set."
            },
            "mrp": {
              "type": "object",
              "example": 62000,
              "nullable": true,
              "description": "Optional. Maximum retail price. Must be zero or greater when set."
            },
            "description": {
              "type": "object",
              "example": "Full product description for catalog detail pages.",
              "nullable": true,
              "description": "Optional. Full product description."
            },
            "shortDescription": {
              "type": "object",
              "example": "High-grade TMT for construction.",
              "maxLength": 500,
              "nullable": true,
              "description": "Optional. Short summary shown in lists and cards."
            },
            "returnRefundPolicy": {
              "type": "object",
              "example": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
              "nullable": true,
              "description": "Optional. Product-wise returns and refund policy."
            }
          }
        },
        "ProductImageBulkDeleteResponseDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "BulkDeleteProductImagesDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "description": "IDs of product images to soft-delete.",
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "BulkProductFeatureHighlightItemDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid",
              "description": "Existing feature id to update. Omit to create a new feature (icon can be uploaded later)."
            },
            "shortTitle": {
              "type": "string",
              "example": "Strong",
              "maxLength": 100
            },
            "shortDescription": {
              "type": "string",
              "example": "Build",
              "maxLength": 255
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0
            }
          },
          "required": [
            "shortTitle",
            "shortDescription"
          ]
        },
        "BulkReplaceProductFeatureHighlightsDto": {
          "type": "object",
          "properties": {
            "items": {
              "description": "Complete set of feature highlights after the request. Empty array clears all.",
              "example": [
                {
                  "id": "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
                  "shortTitle": "Strong",
                  "shortDescription": "Build",
                  "sortOrder": 0
                },
                {
                  "shortTitle": "Durable",
                  "shortDescription": "Long lasting",
                  "sortOrder": 1
                }
              ],
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/BulkProductFeatureHighlightItemDto"
              }
            }
          },
          "required": [
            "items"
          ]
        },
        "BulkProductSpecHighlightItemDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid",
              "description": "Existing highlight id to update. Omit to create a new highlight."
            },
            "label": {
              "type": "string",
              "example": "Brand",
              "maxLength": 100
            },
            "value": {
              "type": "string",
              "example": "Jumbo TMT",
              "maxLength": 255
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0
            }
          },
          "required": [
            "label",
            "value"
          ]
        },
        "BulkReplaceProductSpecHighlightsDto": {
          "type": "object",
          "properties": {
            "items": {
              "description": "Complete set of spec highlights after the request. Empty array clears all.",
              "example": [
                {
                  "id": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
                  "label": "Diameter",
                  "value": "12mm",
                  "sortOrder": 0
                },
                {
                  "label": "Grade",
                  "value": "Fe 500D",
                  "sortOrder": 1
                }
              ],
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/BulkProductSpecHighlightItemDto"
              }
            }
          },
          "required": [
            "items"
          ]
        },
        "UpdateProductSpecHighlightDto": {
          "type": "object",
          "properties": {
            "label": {
              "type": "string",
              "example": "Brand",
              "maxLength": 100
            },
            "value": {
              "type": "string",
              "example": "Jumbo TMT",
              "maxLength": 255
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0
            }
          }
        },
        "CreateProductVariationAttributeValueDto": {
          "type": "object",
          "properties": {
            "value": {
              "type": "string",
              "example": "550D",
              "maxLength": 100
            },
            "hintText": {
              "type": "object",
              "example": "High tensile strength for heavy structures.",
              "maxLength": 255,
              "nullable": true,
              "description": "Optional hint shown with this value. Send null or omit to clear."
            },
            "adjustmentType": {
              "type": "string",
              "enum": [
                "extra",
                "lower"
              ],
              "example": "extra",
              "description": "extra adds adjustmentAmount to the base price. lower subtracts it."
            },
            "adjustmentAmount": {
              "type": "number",
              "example": 1500,
              "description": "Rupees per customer buy unit. Always zero or positive. Direction comes from adjustmentType."
            }
          },
          "required": [
            "value",
            "adjustmentType",
            "adjustmentAmount"
          ]
        },
        "CreateProductVariationAttributeDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Grade",
              "maxLength": 100
            },
            "values": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CreateProductVariationAttributeValueDto"
              }
            }
          },
          "required": [
            "name",
            "values"
          ]
        },
        "CreateProductVariationAttributesDto": {
          "type": "object",
          "properties": {
            "attributes": {
              "description": "Live attribute set. Send an empty array to clear every variation attribute.",
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/CreateProductVariationAttributeDto"
              }
            }
          },
          "required": [
            "attributes"
          ]
        },
        "ProductVariationAttributeValueImageBulkDeleteResponseDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "BulkDeleteProductVariationAttributeValueImagesDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "description": "IDs of attribute-value images to soft-delete. They may belong to different values of this product.",
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "ProductVariantGenerateResponseDto": {
          "type": "object",
          "properties": {
            "variants": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductVariantResponseDto"
              }
            },
            "created": {
              "type": "number",
              "example": 1
            },
            "kept": {
              "type": "number",
              "example": 2
            },
            "keptInactive": {
              "type": "number",
              "example": 1,
              "description": "Combinations removed from attributes that stayed inactive because orderCount is greater than 0."
            }
          },
          "required": [
            "variants",
            "created",
            "kept",
            "keptInactive"
          ]
        },
        "ProductVariantImageBulkDeleteResponseDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "BulkDeleteProductVariantImagesDto": {
          "type": "object",
          "properties": {
            "imageIds": {
              "description": "IDs of variant images to soft-delete. They may belong to different variants of this product.",
              "example": [
                "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
                "b2c3d4e5-f6a7-8901-bcde-f12345678901"
              ],
              "type": "array",
              "items": {
                "type": "string",
                "format": "uuid"
              }
            }
          },
          "required": [
            "imageIds"
          ]
        },
        "ProductFilterConfigItemResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "attributeName": {
              "type": "string",
              "example": "Diameter"
            },
            "sortOrder": {
              "type": "number",
              "example": 0
            },
            "isActive": {
              "type": "boolean",
              "example": true
            }
          },
          "required": [
            "id",
            "attributeName",
            "sortOrder",
            "isActive"
          ]
        },
        "ProductFilterConfigResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "scopeType": {
              "type": "string",
              "enum": [
                "category",
                "brand"
              ],
              "example": "category"
            },
            "categoryId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "category": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "brandId": {
              "type": "string",
              "format": "uuid",
              "nullable": true
            },
            "brand": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/RelatedNameDto"
                }
              ]
            },
            "scopeName": {
              "type": "string",
              "example": "TMT"
            },
            "items": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductFilterConfigItemResponseDto"
              }
            },
            "isActive": {
              "type": "boolean"
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "scopeType",
            "categoryId",
            "category",
            "brandId",
            "brand",
            "scopeName",
            "items",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ProductFilterAttributeNamesResponseDto": {
          "type": "object",
          "properties": {
            "attributeNames": {
              "example": [
                "Diameter",
                "Grade"
              ],
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "required": [
            "attributeNames"
          ]
        },
        "ProductFilterListingPreviewAttributeResponseDto": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "example": "Diameter"
            },
            "values": {
              "example": [
                "8mm",
                "10mm",
                "12mm"
              ],
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "required": [
            "name",
            "values"
          ]
        },
        "ProductFilterListingPreviewResponseDto": {
          "type": "object",
          "properties": {
            "attributes": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductFilterListingPreviewAttributeResponseDto"
              }
            }
          },
          "required": [
            "attributes"
          ]
        },
        "ProductFilterConfigItemDto": {
          "type": "object",
          "properties": {
            "attributeName": {
              "type": "string",
              "example": "Diameter",
              "maxLength": 100
            },
            "sortOrder": {
              "type": "number",
              "example": 0,
              "minimum": 0
            },
            "isActive": {
              "type": "boolean",
              "example": true
            }
          },
          "required": [
            "attributeName"
          ]
        },
        "CreateProductFilterConfigDto": {
          "type": "object",
          "properties": {
            "scopeType": {
              "type": "string",
              "enum": [
                "category",
                "brand"
              ],
              "example": "category"
            },
            "categoryId": {
              "type": "string",
              "format": "uuid",
              "example": "11111111-1111-1111-1111-111111111111"
            },
            "brandId": {
              "type": "string",
              "format": "uuid",
              "example": "22222222-2222-2222-2222-222222222222"
            },
            "items": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductFilterConfigItemDto"
              }
            }
          },
          "required": [
            "scopeType",
            "items"
          ]
        },
        "UpdateProductFilterConfigDto": {
          "type": "object",
          "properties": {
            "items": {
              "type": "array",
              "items": {
                "$ref": "#/components/schemas/ProductFilterConfigItemDto"
              }
            }
          }
        },
        "SearchGroupResponseDto": {
          "type": "object",
          "properties": {
            "items": {
              "description": "Matching rows for this group. Suggestion responses return a short preview.",
              "example": [
                {
                  "id": "11111111-1111-4111-8111-111111111111",
                  "name": "TMT"
                }
              ],
              "type": "array",
              "items": {
                "type": "array"
              }
            },
            "total": {
              "type": "number",
              "example": 12,
              "description": "Total matches in this group, including rows not returned in `items`."
            }
          },
          "required": [
            "items",
            "total"
          ]
        },
        "SearchGroupedResponseDto": {
          "type": "object",
          "properties": {
            "categories": {
              "description": "Up to 3 matching categories, plus the full category match count.",
              "example": {
                "items": [
                  {
                    "id": "11111111-1111-4111-8111-111111111111",
                    "name": "TMT",
                    "description": "TMT bars, sold by size",
                    "isComingSoon": false,
                    "sortOrder": 0,
                    "images": [
                      {
                        "id": "c1111111-1111-4111-8111-111111111111",
                        "categoryId": "11111111-1111-4111-8111-111111111111",
                        "originalFileName": "tmt.jpg",
                        "fileName": "categoryImage-1719000000000.jpg",
                        "filePath": "https://cdn.example.com/category-images/categoryImage-1719000000000.jpg",
                        "isActive": true,
                        "createdAt": "2026-12-20T10:00:00.000Z",
                        "updatedAt": "2026-12-21T10:00:00.000Z"
                      }
                    ],
                    "productsCount": 12,
                    "isActive": true,
                    "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                    "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                    "createdAt": "2026-12-20T10:00:00.000Z",
                    "updatedAt": "2026-12-21T10:00:00.000Z"
                  }
                ],
                "total": 2
              },
              "allOf": [
                {
                  "$ref": "#/components/schemas/SearchGroupResponseDto"
                }
              ]
            },
            "brands": {
              "description": "Up to 3 matching brands, plus the full brand match count.",
              "example": {
                "items": [
                  {
                    "id": "22222222-2222-4222-8222-222222222222",
                    "name": "Jumbo TMT",
                    "description": "Explore all products",
                    "sortOrder": 0,
                    "images": [
                      {
                        "id": "b2222222-2222-4222-8222-222222222222",
                        "brandId": "22222222-2222-4222-8222-222222222222",
                        "originalFileName": "logo.jpg",
                        "fileName": "brandImage-1719000000000.jpg",
                        "filePath": "https://cdn.example.com/brand-images/brandImage-1719000000000.jpg",
                        "isActive": true,
                        "createdAt": "2026-12-20T10:00:00.000Z",
                        "updatedAt": "2026-12-21T10:00:00.000Z"
                      }
                    ],
                    "productsCount": 8,
                    "isActive": true,
                    "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                    "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                    "createdAt": "2026-12-20T10:00:00.000Z",
                    "updatedAt": "2026-12-21T10:00:00.000Z"
                  }
                ],
                "total": 1
              },
              "allOf": [
                {
                  "$ref": "#/components/schemas/SearchGroupResponseDto"
                }
              ]
            },
            "products": {
              "description": "Up to 5 matching products, plus the full product match count.",
              "example": {
                "items": [
                  {
                    "id": "55555555-5555-4555-8555-555555555555",
                    "productName": "TMT Bar 12mm",
                    "categoryId": "11111111-1111-4111-8111-111111111111",
                    "category": {
                      "id": "11111111-1111-4111-8111-111111111111",
                      "name": "TMT"
                    },
                    "brandId": "22222222-2222-4222-8222-222222222222",
                    "brand": {
                      "id": "22222222-2222-4222-8222-222222222222",
                      "name": "Jumbo TMT"
                    },
                    "customerBuyUnitId": "33333333-3333-4333-8333-333333333333",
                    "customerBuyUnit": {
                      "id": "33333333-3333-4333-8333-333333333333",
                      "name": "Kg"
                    },
                    "adSellUnitId": "44444444-4444-4444-8444-444444444444",
                    "adSellUnit": {
                      "id": "44444444-4444-4444-8444-444444444444",
                      "name": "Ton"
                    },
                    "conversionRate": 1000,
                    "rate": 55000,
                    "mrp": 62000,
                    "discountAmount": 7000,
                    "description": "Full product description for catalog detail pages.",
                    "shortDescription": "High-grade TMT for construction.",
                    "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                    "images": [
                      {
                        "id": "d5555555-5555-4555-8555-555555555555",
                        "productId": "55555555-5555-4555-8555-555555555555",
                        "originalFileName": "tmt.jpg",
                        "fileName": "productImage-1719000000000.jpg",
                        "filePath": "https://cdn.example.com/product-images/productImage-1719000000000.jpg",
                        "isActive": true,
                        "createdAt": "2026-12-20T10:00:00.000Z",
                        "updatedAt": "2026-12-21T10:00:00.000Z"
                      }
                    ],
                    "featureHighlights": [
                      {
                        "id": "f5555555-5555-4555-8555-555555555555",
                        "productId": "55555555-5555-4555-8555-555555555555",
                        "icon": "https://cdn.example.com/product-feature-highlight-icons/featureHighlightIcon-1719000000000-0.png",
                        "shortTitle": "Strong",
                        "shortDescription": "High tensile strength",
                        "sortOrder": 0,
                        "isActive": true,
                        "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                        "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                        "createdAt": "2026-12-20T10:00:00.000Z",
                        "updatedAt": "2026-12-21T10:00:00.000Z"
                      }
                    ],
                    "specHighlights": [
                      {
                        "id": "e5555555-5555-4555-8555-555555555555",
                        "productId": "55555555-5555-4555-8555-555555555555",
                        "label": "Brand",
                        "value": "Jumbo TMT",
                        "sortOrder": 0,
                        "isActive": true,
                        "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                        "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                        "createdAt": "2026-12-20T10:00:00.000Z",
                        "updatedAt": "2026-12-21T10:00:00.000Z"
                      }
                    ],
                    "optionsCount": 6,
                    "isActive": true,
                    "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                    "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                    "createdAt": "2026-12-20T10:00:00.000Z",
                    "updatedAt": "2026-12-21T10:00:00.000Z"
                  }
                ],
                "total": 12
              },
              "allOf": [
                {
                  "$ref": "#/components/schemas/SearchGroupResponseDto"
                }
              ]
            }
          },
          "required": [
            "categories",
            "brands",
            "products"
          ]
        },
        "SearchTypedResponseDto": {
          "type": "object",
          "properties": {
            "items": {
              "description": "See all rows for `type=products`, `type=categories`, or `type=brands`.",
              "example": [
                {
                  "id": "55555555-5555-4555-8555-555555555555",
                  "productName": "TMT Bar 12mm",
                  "categoryId": "11111111-1111-4111-8111-111111111111",
                  "category": {
                    "id": "11111111-1111-4111-8111-111111111111",
                    "name": "TMT"
                  },
                  "brandId": "22222222-2222-4222-8222-222222222222",
                  "brand": {
                    "id": "22222222-2222-4222-8222-222222222222",
                    "name": "Jumbo TMT"
                  },
                  "customerBuyUnitId": "33333333-3333-4333-8333-333333333333",
                  "customerBuyUnit": {
                    "id": "33333333-3333-4333-8333-333333333333",
                    "name": "Kg"
                  },
                  "adSellUnitId": "44444444-4444-4444-8444-444444444444",
                  "adSellUnit": {
                    "id": "44444444-4444-4444-8444-444444444444",
                    "name": "Ton"
                  },
                  "conversionRate": 1000,
                  "rate": 55000,
                  "mrp": 62000,
                  "discountAmount": 7000,
                  "description": "Full product description for catalog detail pages.",
                  "shortDescription": "High-grade TMT for construction.",
                  "returnRefundPolicy": "Inspect and report damaged items at delivery.\nEligible replacements within 72 hours.",
                  "images": [
                    {
                      "id": "d5555555-5555-4555-8555-555555555555",
                      "productId": "55555555-5555-4555-8555-555555555555",
                      "originalFileName": "tmt.jpg",
                      "fileName": "productImage-1719000000000.jpg",
                      "filePath": "https://cdn.example.com/product-images/productImage-1719000000000.jpg",
                      "isActive": true,
                      "createdAt": "2026-12-20T10:00:00.000Z",
                      "updatedAt": "2026-12-21T10:00:00.000Z"
                    }
                  ],
                  "featureHighlights": [
                    {
                      "id": "f5555555-5555-4555-8555-555555555555",
                      "productId": "55555555-5555-4555-8555-555555555555",
                      "icon": "https://cdn.example.com/product-feature-highlight-icons/featureHighlightIcon-1719000000000-0.png",
                      "shortTitle": "Strong",
                      "shortDescription": "High tensile strength",
                      "sortOrder": 0,
                      "isActive": true,
                      "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                      "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                      "createdAt": "2026-12-20T10:00:00.000Z",
                      "updatedAt": "2026-12-21T10:00:00.000Z"
                    }
                  ],
                  "specHighlights": [
                    {
                      "id": "e5555555-5555-4555-8555-555555555555",
                      "productId": "55555555-5555-4555-8555-555555555555",
                      "label": "Brand",
                      "value": "Jumbo TMT",
                      "sortOrder": 0,
                      "isActive": true,
                      "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                      "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                      "createdAt": "2026-12-20T10:00:00.000Z",
                      "updatedAt": "2026-12-21T10:00:00.000Z"
                    }
                  ],
                  "optionsCount": 6,
                  "isActive": true,
                  "createdBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                  "updatedBy": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
                  "createdAt": "2026-12-20T10:00:00.000Z",
                  "updatedAt": "2026-12-21T10:00:00.000Z"
                }
              ],
              "type": "array",
              "items": {
                "type": "array"
              }
            },
            "filters": {
              "description": "Present on page 1 of type=products. Same shape as GET /products/filters.",
              "example": {
                "categories": [
                  {
                    "id": "11111111-1111-4111-8111-111111111111",
                    "name": "TMT"
                  }
                ],
                "brands": [
                  {
                    "id": "22222222-2222-4222-8222-222222222222",
                    "name": "Jumbo TMT"
                  }
                ],
                "products": [
                  {
                    "id": "55555555-5555-4555-8555-555555555555",
                    "name": "TMT Bar 12mm"
                  }
                ],
                "customerBuyUnits": [
                  {
                    "id": "33333333-3333-4333-8333-333333333333",
                    "name": "Kg"
                  }
                ],
                "adSellUnits": [
                  {
                    "id": "44444444-4444-4444-8444-444444444444",
                    "name": "Ton"
                  }
                ],
                "attributes": [
                  {
                    "name": "Diameter",
                    "values": [
                      "8mm",
                      "10mm",
                      "12mm"
                    ]
                  }
                ],
                "appliedScope": "category"
              },
              "allOf": [
                {
                  "$ref": "#/components/schemas/ProductFiltersResponseDto"
                }
              ]
            }
          },
          "required": [
            "items"
          ]
        },
        "AppMaintenanceNoticeResponseDto": {
          "type": "object",
          "properties": {
            "message": {
              "type": "string",
              "example": "Scheduled maintenance tonight from 2:00 AM to 4:00 AM IST."
            },
            "startsAt": {
              "type": "string",
              "format": "date-time"
            },
            "endsAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "message",
            "startsAt",
            "endsAt"
          ]
        },
        "AppProfileUpdateResponseDto": {
          "type": "object",
          "properties": {
            "title": {
              "type": "string",
              "example": "Update Available"
            },
            "message": {
              "type": "string",
              "example": "Enjoy a more seamless shopping experience"
            },
            "badgeLabel": {
              "type": "string",
              "example": "NEW"
            }
          },
          "required": [
            "title",
            "message",
            "badgeLabel"
          ]
        },
        "AppVersionCheckResponseDto": {
          "type": "object",
          "properties": {
            "status": {
              "type": "string",
              "enum": [
                "OK",
                "OPTIONAL_UPDATE",
                "FORCE_UPDATE",
                "MAINTENANCE"
              ],
              "example": "OPTIONAL_UPDATE"
            },
            "latestVersion": {
              "type": "string",
              "nullable": true,
              "example": "1.2.0"
            },
            "minSupportedVersion": {
              "type": "string",
              "nullable": true,
              "example": "1.0.0"
            },
            "updateType": {
              "type": "string",
              "enum": [
                "NONE",
                "OPTIONAL",
                "FORCE"
              ],
              "nullable": true,
              "example": "OPTIONAL"
            },
            "storeUrl": {
              "type": "string",
              "nullable": true,
              "example": "https://play.google.com/store/apps/details?id=com.jumbo.ecom"
            },
            "title": {
              "type": "string",
              "nullable": true,
              "example": "New Update Available"
            },
            "message": {
              "type": "string",
              "nullable": true,
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements."
            },
            "badgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW VERSION"
            },
            "primaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now"
            },
            "secondaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Remind Me Later",
              "description": "Remind Me Later on OPTIONAL_UPDATE; Close App on MAINTENANCE."
            },
            "retryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": null,
              "description": "Try Again label on MAINTENANCE."
            },
            "releaseNotes": {
              "type": "string",
              "nullable": true,
              "example": "Faster checkout and bug fixes."
            },
            "reminderIntervalHours": {
              "type": "number",
              "nullable": true,
              "example": 24
            },
            "storeErrorMessage": {
              "type": "string",
              "nullable": true,
              "example": "Unable to open the store. Please try again later."
            },
            "maintenanceEndsAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": null
            },
            "maintenanceEndLabel": {
              "type": "string",
              "nullable": true,
              "example": null
            },
            "maintenanceNotice": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/AppMaintenanceNoticeResponseDto"
                }
              ]
            },
            "profileUpdate": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/AppProfileUpdateResponseDto"
                }
              ]
            },
            "serverTime": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "status",
            "latestVersion",
            "minSupportedVersion",
            "updateType",
            "storeUrl",
            "title",
            "message",
            "badgeLabel",
            "primaryButtonLabel",
            "secondaryButtonLabel",
            "retryButtonLabel",
            "releaseNotes",
            "reminderIntervalHours",
            "storeErrorMessage",
            "maintenanceEndsAt",
            "maintenanceEndLabel",
            "maintenanceNotice",
            "profileUpdate",
            "serverTime"
          ]
        },
        "AppVersionBlockResponseDto": {
          "type": "object",
          "properties": {
            "status": {
              "type": "string",
              "enum": [
                "OK",
                "OPTIONAL_UPDATE",
                "FORCE_UPDATE",
                "MAINTENANCE"
              ],
              "example": "OPTIONAL_UPDATE"
            },
            "latestVersion": {
              "type": "string",
              "nullable": true,
              "example": "1.2.0"
            },
            "minSupportedVersion": {
              "type": "string",
              "nullable": true,
              "example": "1.0.0"
            },
            "updateType": {
              "type": "string",
              "enum": [
                "NONE",
                "OPTIONAL",
                "FORCE"
              ],
              "nullable": true,
              "example": "OPTIONAL"
            },
            "storeUrl": {
              "type": "string",
              "nullable": true,
              "example": "https://play.google.com/store/apps/details?id=com.jumbo.ecom"
            },
            "title": {
              "type": "string",
              "nullable": true,
              "example": "New Update Available"
            },
            "message": {
              "type": "string",
              "nullable": true,
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements."
            },
            "badgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW VERSION"
            },
            "primaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now"
            },
            "secondaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Remind Me Later",
              "description": "Remind Me Later on OPTIONAL_UPDATE; Close App on MAINTENANCE."
            },
            "retryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": null,
              "description": "Try Again label on MAINTENANCE."
            },
            "releaseNotes": {
              "type": "string",
              "nullable": true,
              "example": "Faster checkout and bug fixes."
            },
            "reminderIntervalHours": {
              "type": "number",
              "nullable": true,
              "example": 24
            },
            "storeErrorMessage": {
              "type": "string",
              "nullable": true,
              "example": "Unable to open the store. Please try again later."
            },
            "maintenanceEndsAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": null
            },
            "maintenanceEndLabel": {
              "type": "string",
              "nullable": true,
              "example": null
            },
            "maintenanceNotice": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/AppMaintenanceNoticeResponseDto"
                }
              ]
            },
            "profileUpdate": {
              "nullable": true,
              "type": "object",
              "allOf": [
                {
                  "$ref": "#/components/schemas/AppProfileUpdateResponseDto"
                }
              ]
            },
            "serverTime": {
              "type": "string",
              "format": "date-time"
            },
            "reasonCode": {
              "type": "string",
              "enum": [
                "APP_MAINTENANCE",
                "APP_FORCE_UPDATE"
              ],
              "example": "APP_MAINTENANCE"
            }
          },
          "required": [
            "status",
            "latestVersion",
            "minSupportedVersion",
            "updateType",
            "storeUrl",
            "title",
            "message",
            "badgeLabel",
            "primaryButtonLabel",
            "secondaryButtonLabel",
            "retryButtonLabel",
            "releaseNotes",
            "reminderIntervalHours",
            "storeErrorMessage",
            "maintenanceEndsAt",
            "maintenanceEndLabel",
            "maintenanceNotice",
            "profileUpdate",
            "serverTime",
            "reasonCode"
          ]
        },
        "AppVersionResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "platform": {
              "type": "string",
              "enum": [
                "android",
                "ios"
              ],
              "example": "android"
            },
            "version": {
              "type": "string",
              "example": "1.2.0"
            },
            "buildNumber": {
              "type": "number",
              "nullable": true,
              "example": 12
            },
            "updateType": {
              "type": "string",
              "enum": [
                "NONE",
                "OPTIONAL",
                "FORCE"
              ],
              "example": "OPTIONAL"
            },
            "title": {
              "type": "string",
              "example": "New Update Available"
            },
            "message": {
              "type": "string",
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements."
            },
            "badgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW VERSION"
            },
            "primaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now"
            },
            "secondaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Remind Me Later"
            },
            "releaseNotes": {
              "type": "string",
              "nullable": true,
              "example": "Faster checkout and bug fixes."
            },
            "status": {
              "type": "string",
              "enum": [
                "ACTIVE",
                "INACTIVE"
              ],
              "example": "ACTIVE"
            },
            "releasedAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": "2026-12-29T10:00:00.000Z"
            },
            "isActive": {
              "type": "boolean",
              "example": true
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "platform",
            "version",
            "buildNumber",
            "updateType",
            "title",
            "message",
            "badgeLabel",
            "primaryButtonLabel",
            "secondaryButtonLabel",
            "releaseNotes",
            "status",
            "releasedAt",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "CreateAppVersionDto": {
          "type": "object",
          "properties": {
            "version": {
              "type": "string",
              "example": "1.2.0",
              "description": "Release version. Unique per platform."
            },
            "buildNumber": {
              "type": "number",
              "nullable": true,
              "example": 12,
              "minimum": 0,
              "maximum": 2147483647,
              "description": "Android versionCode or iOS build number. Stored as metadata only."
            },
            "updateType": {
              "type": "string",
              "enum": [
                "NONE",
                "OPTIONAL",
                "FORCE"
              ],
              "example": "OPTIONAL"
            },
            "title": {
              "type": "string",
              "example": "New Update Available",
              "maxLength": 150
            },
            "message": {
              "type": "string",
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements.",
              "maxLength": 2000
            },
            "badgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW VERSION",
              "maxLength": 60
            },
            "primaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now",
              "maxLength": 60
            },
            "secondaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Remind Me Later",
              "maxLength": 60
            },
            "releaseNotes": {
              "type": "string",
              "nullable": true,
              "example": "Faster checkout and bug fixes.",
              "maxLength": 5000
            },
            "releasedAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": "2026-12-29T10:00:00.000Z",
              "description": "Release publish timestamp. ISO 8601 with Z or a UTC offset."
            },
            "activateOnSave": {
              "type": "boolean",
              "example": false,
              "description": "When true, activates this release in the same transaction."
            },
            "platform": {
              "type": "string",
              "enum": [
                "android",
                "ios"
              ],
              "example": "android"
            }
          },
          "required": [
            "version",
            "updateType",
            "title",
            "message",
            "platform"
          ]
        },
        "ReplaceAppVersionDto": {
          "type": "object",
          "properties": {
            "version": {
              "type": "string",
              "example": "1.2.0",
              "description": "Release version. Unique per platform."
            },
            "buildNumber": {
              "type": "number",
              "nullable": true,
              "example": 12,
              "minimum": 0,
              "maximum": 2147483647,
              "description": "Android versionCode or iOS build number. Stored as metadata only."
            },
            "updateType": {
              "type": "string",
              "enum": [
                "NONE",
                "OPTIONAL",
                "FORCE"
              ],
              "example": "OPTIONAL"
            },
            "title": {
              "type": "string",
              "example": "New Update Available",
              "maxLength": 150
            },
            "message": {
              "type": "string",
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements.",
              "maxLength": 2000
            },
            "badgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW VERSION",
              "maxLength": 60
            },
            "primaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now",
              "maxLength": 60
            },
            "secondaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Remind Me Later",
              "maxLength": 60
            },
            "releaseNotes": {
              "type": "string",
              "nullable": true,
              "example": "Faster checkout and bug fixes.",
              "maxLength": 5000
            },
            "releasedAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": "2026-12-29T10:00:00.000Z",
              "description": "Release publish timestamp. ISO 8601 with Z or a UTC offset."
            },
            "activateOnSave": {
              "type": "boolean",
              "example": false,
              "description": "When true, activates this release in the same transaction."
            }
          },
          "required": [
            "version",
            "updateType",
            "title",
            "message"
          ]
        },
        "UpdateAppVersionDto": {
          "type": "object",
          "properties": {
            "version": {
              "type": "string",
              "example": "1.2.0",
              "description": "Release version. Unique per platform."
            },
            "buildNumber": {
              "type": "number",
              "nullable": true,
              "example": 12,
              "minimum": 0,
              "maximum": 2147483647,
              "description": "Android versionCode or iOS build number. Stored as metadata only."
            },
            "updateType": {
              "type": "string",
              "enum": [
                "NONE",
                "OPTIONAL",
                "FORCE"
              ],
              "example": "OPTIONAL"
            },
            "title": {
              "type": "string",
              "example": "New Update Available",
              "maxLength": 150
            },
            "message": {
              "type": "string",
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements.",
              "maxLength": 2000
            },
            "badgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW VERSION",
              "maxLength": 60
            },
            "primaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now",
              "maxLength": 60
            },
            "secondaryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Remind Me Later",
              "maxLength": 60
            },
            "releaseNotes": {
              "type": "string",
              "nullable": true,
              "example": "Faster checkout and bug fixes.",
              "maxLength": 5000
            },
            "releasedAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": "2026-12-29T10:00:00.000Z",
              "description": "Release publish timestamp. ISO 8601 with Z or a UTC offset."
            },
            "activateOnSave": {
              "type": "boolean",
              "example": false,
              "description": "When true, activates this release in the same transaction."
            }
          }
        },
        "AppPlatformConfigResponseDto": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "format": "uuid"
            },
            "platform": {
              "type": "string",
              "enum": [
                "android",
                "ios"
              ],
              "example": "android"
            },
            "storeUrl": {
              "type": "string",
              "nullable": true,
              "example": "https://play.google.com/store/apps/details?id=com.jumbo.ecom"
            },
            "minSupportedVersion": {
              "type": "string",
              "example": "1.0.0"
            },
            "optionalReminderIntervalHours": {
              "type": "number",
              "nullable": true,
              "example": 24
            },
            "isMaintenanceMode": {
              "type": "boolean",
              "example": false
            },
            "maintenanceState": {
              "type": "string",
              "enum": [
                "OFF",
                "SCHEDULED",
                "ACTIVE"
              ],
              "example": "OFF",
              "description": "Live maintenance state computed from the toggle and schedule."
            },
            "maintenanceTitle": {
              "type": "string",
              "nullable": true,
              "example": "We'll Be Back Soon"
            },
            "maintenanceMessage": {
              "type": "string",
              "nullable": true,
              "example": "Jumbo Ecom is currently undergoing scheduled maintenance to serve you better. Thank you for your patience."
            },
            "maintenanceStartAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": null
            },
            "maintenanceEndAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": null
            },
            "maintenanceNoticeMessage": {
              "type": "string",
              "nullable": true,
              "example": null
            },
            "maintenanceRetryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Try Again"
            },
            "maintenanceCloseButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Close App"
            },
            "maintenanceEndLabel": {
              "type": "string",
              "nullable": true,
              "example": "Expected back by"
            },
            "profileUpdateTitle": {
              "type": "string",
              "nullable": true,
              "example": "Update Available"
            },
            "profileUpdateMessage": {
              "type": "string",
              "nullable": true,
              "example": "Enjoy a more seamless shopping experience"
            },
            "profileUpdateBadgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW"
            },
            "fallbackForceUpdateTitle": {
              "type": "string",
              "nullable": true,
              "example": "Update Required"
            },
            "fallbackForceUpdateMessage": {
              "type": "string",
              "nullable": true,
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements. Please update now to continue."
            },
            "fallbackForceUpdateBadgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "REQUIRED UPDATE"
            },
            "fallbackUpdateButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now"
            },
            "fallbackStoreErrorMessage": {
              "type": "string",
              "nullable": true,
              "example": "Unable to open the store. Please try again later."
            },
            "isActive": {
              "type": "boolean",
              "example": true
            },
            "createdBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "updatedBy": {
              "type": "string",
              "nullable": true,
              "format": "uuid"
            },
            "createdAt": {
              "type": "string",
              "format": "date-time"
            },
            "updatedAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "id",
            "platform",
            "storeUrl",
            "minSupportedVersion",
            "optionalReminderIntervalHours",
            "isMaintenanceMode",
            "maintenanceState",
            "maintenanceTitle",
            "maintenanceMessage",
            "maintenanceStartAt",
            "maintenanceEndAt",
            "maintenanceNoticeMessage",
            "maintenanceRetryButtonLabel",
            "maintenanceCloseButtonLabel",
            "maintenanceEndLabel",
            "profileUpdateTitle",
            "profileUpdateMessage",
            "profileUpdateBadgeLabel",
            "fallbackForceUpdateTitle",
            "fallbackForceUpdateMessage",
            "fallbackForceUpdateBadgeLabel",
            "fallbackUpdateButtonLabel",
            "fallbackStoreErrorMessage",
            "isActive",
            "createdBy",
            "updatedBy",
            "createdAt",
            "updatedAt"
          ]
        },
        "ReplaceAppPlatformConfigDto": {
          "type": "object",
          "properties": {
            "storeUrl": {
              "type": "string",
              "example": "https://play.google.com/store/apps/details?id=com.jumbo.ecom",
              "description": "https Play Store URL for android or App Store URL for ios."
            },
            "minSupportedVersion": {
              "type": "string",
              "example": "1.0.0",
              "description": "Installed versions below this always receive FORCE_UPDATE."
            },
            "optionalReminderIntervalHours": {
              "type": "number",
              "nullable": true,
              "example": 24,
              "minimum": 1,
              "maximum": 8760,
              "description": "Cooldown after Remind Me Later. Null uses 24."
            },
            "isMaintenanceMode": {
              "type": "boolean",
              "example": false,
              "description": "Manual maintenance toggle for this platform."
            },
            "maintenanceTitle": {
              "type": "string",
              "nullable": true,
              "example": "We'll Be Back Soon",
              "maxLength": 150
            },
            "maintenanceMessage": {
              "type": "string",
              "nullable": true,
              "example": "Jumbo Ecom is currently undergoing scheduled maintenance to serve you better. Thank you for your patience.",
              "maxLength": 2000
            },
            "maintenanceStartAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": "2026-12-30T02:00:00+05:30",
              "description": "Scheduled maintenance start. Send together with maintenanceEndAt. ISO 8601 with Z or a UTC offset."
            },
            "maintenanceEndAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": "2026-12-30T04:00:00+05:30",
              "description": "Scheduled maintenance end. Must be after maintenanceStartAt. ISO 8601 with Z or a UTC offset."
            },
            "maintenanceNoticeMessage": {
              "type": "string",
              "nullable": true,
              "example": "Scheduled maintenance tonight from 2:00 AM to 4:00 AM IST.",
              "maxLength": 2000,
              "description": "Upcoming-maintenance banner text shown before maintenanceStartAt."
            },
            "maintenanceRetryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Try Again",
              "maxLength": 60
            },
            "maintenanceCloseButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Close App",
              "maxLength": 60
            },
            "maintenanceEndLabel": {
              "type": "string",
              "nullable": true,
              "example": "Expected back by",
              "maxLength": 60
            },
            "profileUpdateTitle": {
              "type": "string",
              "nullable": true,
              "example": "Update Available",
              "maxLength": 150
            },
            "profileUpdateMessage": {
              "type": "string",
              "nullable": true,
              "example": "Enjoy a more seamless shopping experience",
              "maxLength": 2000
            },
            "profileUpdateBadgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW",
              "maxLength": 60
            },
            "fallbackForceUpdateTitle": {
              "type": "string",
              "nullable": true,
              "example": "Update Required",
              "maxLength": 150
            },
            "fallbackForceUpdateMessage": {
              "type": "string",
              "nullable": true,
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements. Please update now to continue.",
              "maxLength": 2000
            },
            "fallbackForceUpdateBadgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "REQUIRED UPDATE",
              "maxLength": 60
            },
            "fallbackUpdateButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now",
              "maxLength": 60
            },
            "fallbackStoreErrorMessage": {
              "type": "string",
              "nullable": true,
              "example": "Unable to open the store. Please try again later.",
              "maxLength": 2000
            }
          },
          "required": [
            "storeUrl",
            "minSupportedVersion",
            "isMaintenanceMode"
          ]
        },
        "UpdateAppPlatformConfigDto": {
          "type": "object",
          "properties": {
            "storeUrl": {
              "type": "string",
              "example": "https://play.google.com/store/apps/details?id=com.jumbo.ecom",
              "description": "https Play Store URL for android or App Store URL for ios."
            },
            "minSupportedVersion": {
              "type": "string",
              "example": "1.0.0",
              "description": "Installed versions below this always receive FORCE_UPDATE."
            },
            "optionalReminderIntervalHours": {
              "type": "number",
              "nullable": true,
              "example": 24,
              "minimum": 1,
              "maximum": 8760,
              "description": "Cooldown after Remind Me Later. Null uses 24."
            },
            "isMaintenanceMode": {
              "type": "boolean",
              "example": false,
              "description": "Manual maintenance toggle for this platform."
            },
            "maintenanceTitle": {
              "type": "string",
              "nullable": true,
              "example": "We'll Be Back Soon",
              "maxLength": 150
            },
            "maintenanceMessage": {
              "type": "string",
              "nullable": true,
              "example": "Jumbo Ecom is currently undergoing scheduled maintenance to serve you better. Thank you for your patience.",
              "maxLength": 2000
            },
            "maintenanceStartAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": "2026-12-30T02:00:00+05:30",
              "description": "Scheduled maintenance start. Send together with maintenanceEndAt. ISO 8601 with Z or a UTC offset."
            },
            "maintenanceEndAt": {
              "type": "string",
              "format": "date-time",
              "nullable": true,
              "example": "2026-12-30T04:00:00+05:30",
              "description": "Scheduled maintenance end. Must be after maintenanceStartAt. ISO 8601 with Z or a UTC offset."
            },
            "maintenanceNoticeMessage": {
              "type": "string",
              "nullable": true,
              "example": "Scheduled maintenance tonight from 2:00 AM to 4:00 AM IST.",
              "maxLength": 2000,
              "description": "Upcoming-maintenance banner text shown before maintenanceStartAt."
            },
            "maintenanceRetryButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Try Again",
              "maxLength": 60
            },
            "maintenanceCloseButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Close App",
              "maxLength": 60
            },
            "maintenanceEndLabel": {
              "type": "string",
              "nullable": true,
              "example": "Expected back by",
              "maxLength": 60
            },
            "profileUpdateTitle": {
              "type": "string",
              "nullable": true,
              "example": "Update Available",
              "maxLength": 150
            },
            "profileUpdateMessage": {
              "type": "string",
              "nullable": true,
              "example": "Enjoy a more seamless shopping experience",
              "maxLength": 2000
            },
            "profileUpdateBadgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "NEW",
              "maxLength": 60
            },
            "fallbackForceUpdateTitle": {
              "type": "string",
              "nullable": true,
              "example": "Update Required",
              "maxLength": 150
            },
            "fallbackForceUpdateMessage": {
              "type": "string",
              "nullable": true,
              "example": "A new version of Jumbo Ecom is ready with important updates and improvements. Please update now to continue.",
              "maxLength": 2000
            },
            "fallbackForceUpdateBadgeLabel": {
              "type": "string",
              "nullable": true,
              "example": "REQUIRED UPDATE",
              "maxLength": 60
            },
            "fallbackUpdateButtonLabel": {
              "type": "string",
              "nullable": true,
              "example": "Update Now",
              "maxLength": 60
            },
            "fallbackStoreErrorMessage": {
              "type": "string",
              "nullable": true,
              "example": "Unable to open the store. Please try again later.",
              "maxLength": 2000
            }
          }
        }
      }
    }
  },
  "customOptions": {
    "persistAuthorization": true,
    "responseInterceptor": function syncSwaggerAuthorization(response) {
    const bearerScheme = 'bearer';
    const ui = globalThis.ui;
    const actions = ui?.authActions;
    if (!actions || !response?.url) {
        return response;
    }
    let pathname = '';
    try {
        pathname = new URL(response.url, 'http://localhost').pathname.replace(/\/$/, '');
    }
    catch {
        return response;
    }
    const rawBody = response.body ?? response.obj;
    let body = null;
    if (rawBody && typeof rawBody === 'object') {
        body = rawBody;
    }
    else if (typeof response.text === 'string') {
        try {
            body = JSON.parse(response.text);
        }
        catch {
            body = null;
        }
    }
    if (!response.ok || body?.status !== true) {
        return response;
    }
    if (pathname === '/auth/login' ||
        pathname === '/auth/verify-otp' ||
        pathname === '/auth/verify-mpin') {
        const accessToken = body.data?.accessToken;
        if (typeof accessToken === 'string' && accessToken.length > 0) {
            actions.authorizeWithPersistOption?.({
                [bearerScheme]: {
                    name: bearerScheme,
                    schema: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT',
                    },
                    value: accessToken,
                },
            });
        }
    }
    if (pathname === '/auth/logout') {
        actions.logoutWithPersistOption?.([bearerScheme]);
    }
    return response;
}
  }
};
  let url = options.swaggerUrl || window.location.origin
  let urls = options.swaggerUrls
  let customOptions = options.customOptions
  let spec1 = options.swaggerDoc
  let swaggerOptions = {
    spec: spec1,
    url: url,
    urls: urls,
    dom_id: '#swagger-ui',
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout"
  }
  for (let attrname in customOptions) {
    swaggerOptions[attrname] = customOptions[attrname];
  }
  let ui = SwaggerUIBundle(swaggerOptions)

  if (customOptions.initOAuth) {
    ui.initOAuth(customOptions.initOAuth)
  }

  if (customOptions.authAction) {
    ui.authActions.authorize(customOptions.authAction)
  }
  
  window.ui = ui
}
