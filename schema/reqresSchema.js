const schema_user = 
  {
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Generated schema for Root",
  "type": "object",
  "properties": {
    "userId": {
      "type": "string"
    },
    "username": {
      "type": "string"
    },
    "age": {
      "type": "number"
    },
    "protected": {
      "type": "boolean"
    }
  },
  "required": [
    "userId",
    "username",
    "age",
    "protected"
  ]
}
export default schema_user;