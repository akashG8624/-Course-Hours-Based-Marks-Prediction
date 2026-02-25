from django.db import models


class StudentData(models.Model):
    name = models.CharField(max_length=100)
    number_of_courses = models.IntegerField()
    marks = models.DecimalField(max_digits=5, decimal_places=2)
    image = models.ImageField(upload_to="images/")

    def __str__(self):
        return f"{self.name} : {self.marks}"


from django.db import models

class StudentPrediction(models.Model):
    number_of_courses = models.IntegerField()
    time_study = models.IntegerField()
    prediction = models.FloatField(null=True, blank=True)

    def __str__(self):
        return f"{self.number_of_courses} courses - {self.time_study} hrs"
