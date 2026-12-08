<?php

namespace App\Policies;

/** Admin and Editor may both manage projects. */
class ProjectPolicy extends ArticlePolicy {}
